const express = require("express");
const crypto = require("crypto");
const nodemailer = require("nodemailer");
const { admin, db } = require("../firebaseAdmin");

const router = express.Router();
const otpCollection = db.collection("emailOtps");
const hashEmail = (email) => crypto.createHash("sha256").update(email).digest("hex");
const hashOtp = (email, otp) => crypto.createHmac("sha256", process.env.OTP_SECRET || process.env.FIREBASE_PROJECT_ID || "aurora-escapes")
  .update(`${email}:${otp}`).digest("hex");

function createTransport() {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    throw new Error("Email service is not configured. Add SMTP_HOST, SMTP_USER and SMTP_PASS to backend/.env.");
  }
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: String(process.env.SMTP_SECURE || "false") === "true",
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
}

router.post("/send-otp", async (req, res) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const name = String(req.body.name || "").trim();
    if (!/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ message: "Enter a valid email address." });
    if (!name) return res.status(400).json({ message: "Name is required." });

    try {
      await admin.auth().getUserByEmail(email);
      return res.status(409).json({ message: "An account already exists with this email. Please sign in." });
    } catch (error) {
      if (error.code !== "auth/user-not-found") throw error;
    }

    const id = hashEmail(email);
    const otpRef = otpCollection.doc(id);
    const existing = await otpRef.get();
    const lastSentAt = existing.exists ? existing.data().lastSentAt || 0 : 0;
    if (Date.now() - lastSentAt < 60_000) {
      return res.status(429).json({ message: "Please wait one minute before requesting another code." });
    }

    const otp = String(crypto.randomInt(100000, 1000000));
    const expiresAt = Date.now() + 5 * 60 * 1000;
    await otpRef.set({ email, name, otpHash: hashOtp(email, otp), expiresAt, attempts: 0, lastSentAt: Date.now() });

    const transporter = createTransport();
    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: email,
      subject: "Your Aurora Escapes verification code",
      text: `Hello ${name}, your Aurora Escapes verification code is ${otp}. It expires in 5 minutes. If you did not request this, ignore this email.`,
      html: `<div style="font-family:Arial,sans-serif;max-width:520px;margin:auto;padding:28px;color:#0f172a"><h2 style="color:#0891b2">Aurora Escapes</h2><p>Hello ${name.replace(/[<>]/g, "")},</p><p>Use this code to verify your email and create your account:</p><div style="font-size:32px;font-weight:bold;letter-spacing:10px;background:#ecfeff;padding:18px;text-align:center;border-radius:12px">${otp}</div><p>This code expires in 5 minutes. If you did not request it, you can ignore this email.</p></div>`,
    });
    return res.json({ success: true, message: "Verification code sent." });
  } catch (error) {
    console.error("Send OTP error:", error);
    return res.status(500).json({ message: error.message || "Could not send verification email." });
  }
});

router.post("/verify-otp", async (req, res) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const otp = String(req.body.otp || "").trim();
    const password = String(req.body.password || "");
    const name = String(req.body.name || "").trim();
    if (!/^\S+@\S+\.\S+$/.test(email) || !/^\d{6}$/.test(otp)) {
      return res.status(400).json({ message: "Enter a valid email and 6-digit code." });
    }
    if (password.length < 8) return res.status(400).json({ message: "Password must contain at least 8 characters." });

    const otpRef = otpCollection.doc(hashEmail(email));
    const snapshot = await otpRef.get();
    if (!snapshot.exists) return res.status(400).json({ message: "No active verification code. Request a new one." });
    const record = snapshot.data();
    if (Date.now() > record.expiresAt) {
      await otpRef.delete();
      return res.status(400).json({ message: "Your code has expired. Request a new one." });
    }
    if ((record.attempts || 0) >= 5) {
      await otpRef.delete();
      return res.status(429).json({ message: "Too many incorrect attempts. Request a new code." });
    }
    const suppliedHash = hashOtp(email, otp);
    const matches = crypto.timingSafeEqual(Buffer.from(suppliedHash, "hex"), Buffer.from(record.otpHash, "hex"));
    if (!matches) {
      await otpRef.update({ attempts: (record.attempts || 0) + 1 });
      return res.status(400).json({ message: "Incorrect verification code." });
    }

    let userRecord;
    try {
      userRecord = await admin.auth().createUser({ email, password, displayName: name || record.name, emailVerified: true });
    } catch (error) {
      if (error.code === "auth/email-already-exists") return res.status(409).json({ message: "An account already exists. Please sign in." });
      throw error;
    }

    const customToken = await admin.auth().createCustomToken(userRecord.uid);
    await otpRef.delete();
    return res.json({ success: true, customToken, user: { uid: userRecord.uid, email: userRecord.email, displayName: userRecord.displayName } });
  } catch (error) {
    console.error("Verify OTP error:", error);
    return res.status(500).json({ message: error.message || "Could not verify your code." });
  }
});

module.exports = router;
