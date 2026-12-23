const admin = require("firebase-admin");

if (!admin.apps.length) {
  const rawServiceAccount = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (rawServiceAccount) {
    const serviceAccount = JSON.parse(rawServiceAccount);
    admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
  } else {
    // On servers with GOOGLE_APPLICATION_CREDENTIALS set, ADC is used.
    admin.initializeApp({ credential: admin.credential.applicationDefault() });
  }
}

const db = admin.firestore();
module.exports = { admin, db };
