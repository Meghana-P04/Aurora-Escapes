import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Compass, Eye, EyeOff, Mail, LockKeyhole, ShieldCheck, UserRound } from "lucide-react";
import { signInWithEmailAndPassword, signInWithCustomToken } from "firebase/auth";
import { auth } from "../firebase";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

function Auth({ initialMode = "signin" }) {
  const [mode, setMode] = useState(initialMode);
  const [step, setStep] = useState("details");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const returnTo = location.state?.from;

  const goAfterAuth = () => {
    if (returnTo?.pathname) {
      navigate(returnTo.pathname, { state: returnTo.state, replace: true });
    } else {
      navigate("/", { replace: true });
    }
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setStep("details");
    setError("");
    setNotice("");
  };

  const sendOtp = async (event) => {
    event.preventDefault();
    setError("");
    setNotice("");
    if (password.length < 8) return setError("Use a password with at least 8 characters.");
    if (password !== confirmPassword) return setError("Passwords do not match.");

    setBusy(true);
    try {
      const response = await fetch(`${API_BASE}/auth/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim().toLowerCase(), name: name.trim() }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Could not send OTP.");
      setStep("otp");
      setNotice("A 6-digit verification code has been sent to your email.");
    } catch (err) {
      setError(err.message || "Could not send OTP. Check your backend and email settings.");
    } finally {
      setBusy(false);
    }
  };

  const verifyOtpAndCreateAccount = async (event) => {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const response = await fetch(`${API_BASE}/auth/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          otp: otp.trim(),
          password,
          name: name.trim(),
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "OTP verification failed.");
      await signInWithCustomToken(auth, data.customToken);
      goAfterAuth();
    } catch (err) {
      setError(err.message || "Could not verify your email.");
    } finally {
      setBusy(false);
    }
  };

  const signIn = async (event) => {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim().toLowerCase(), password);
      goAfterAuth();
    } catch (err) {
      const messages = {
        "auth/invalid-credential": "Email or password is incorrect.",
        "auth/user-not-found": "No account exists with this email.",
        "auth/wrong-password": "Email or password is incorrect.",
        "auth/too-many-requests": "Too many attempts. Please try again later.",
      };
      setError(messages[err.code] || err.message || "Sign in failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-10">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2">
        <section className="relative hidden min-h-[650px] flex-col justify-between overflow-hidden bg-slate-900 p-10 text-white md:flex">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=85')] bg-cover bg-center opacity-45" />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-slate-900/60 to-cyan-950/70" />
          <div className="relative flex items-center gap-3">
            <Compass className="text-cyan-300" size={38} />
            <div><p className="font-serif text-2xl font-bold">Aurora Escapes</p><p className="text-[9px] tracking-[0.28em] text-cyan-200">TRAVEL SMARTER · GO FURTHER</p></div>
          </div>
          <div className="relative max-w-sm">
            <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-cyan-300">YOUR JOURNEY, YOUR WAY</p>
            <h1 className="font-serif text-5xl font-bold leading-tight">Every great journey starts here.</h1>
            <p className="mt-5 leading-7 text-slate-200">Create thoughtful itineraries, keep your travel plans together, and return to your adventures whenever you want.</p>
          </div>
          <p className="relative text-xs text-slate-300">Plan smarter. Travel further.</p>
        </section>

        <section className="flex items-center justify-center px-6 py-10 sm:px-10">
          <div className="w-full max-w-md">
            <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900"><ArrowLeft size={16}/> Back to home</Link>
            <div className="mb-7 md:hidden"><div className="flex items-center gap-2"><Compass className="text-cyan-600"/><span className="font-serif text-xl font-bold">Aurora Escapes</span></div></div>
            <p className="text-xs font-bold tracking-[0.2em] text-cyan-700">YOUR TRAVEL ACCOUNT</p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-slate-900">{mode === "signup" ? (step === "otp" ? "Verify your email" : "Create your account") : "Welcome back"}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">{mode === "signup" ? "Sign up to save and manage all your planned trips." : "Sign in to continue planning and access your saved trips."}</p>

            {mode === "signin" ? (
              <form onSubmit={signIn} className="mt-8 space-y-4">
                <label className="block text-sm font-medium text-slate-700">Email address<div className="mt-2 flex items-center gap-3 rounded-xl border border-slate-200 px-4"><Mail size={18} className="text-slate-400"/><input required type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" className="w-full bg-transparent py-3.5 outline-none"/></div></label>
                <label className="block text-sm font-medium text-slate-700">Password<div className="mt-2 flex items-center gap-3 rounded-xl border border-slate-200 px-4"><LockKeyhole size={18} className="text-slate-400"/><input required type={showPassword?"text":"password"} autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password" className="w-full bg-transparent py-3.5 outline-none"/><button type="button" onClick={()=>setShowPassword(v=>!v)} className="text-slate-400">{showPassword?<EyeOff size={18}/>:<Eye size={18}/>}</button></div></label>
                {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
                <button disabled={busy} className="w-full rounded-xl bg-slate-950 py-3.5 font-semibold text-white transition hover:bg-cyan-700 disabled:opacity-60">{busy?"Signing in…":"Sign In"}</button>
              </form>
            ) : step === "details" ? (
              <form onSubmit={sendOtp} className="mt-8 space-y-4">
                <label className="block text-sm font-medium text-slate-700">Full name<div className="mt-2 flex items-center gap-3 rounded-xl border border-slate-200 px-4"><UserRound size={18} className="text-slate-400"/><input required value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" className="w-full bg-transparent py-3.5 outline-none"/></div></label>
                <label className="block text-sm font-medium text-slate-700">Email address<div className="mt-2 flex items-center gap-3 rounded-xl border border-slate-200 px-4"><Mail size={18} className="text-slate-400"/><input required type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" className="w-full bg-transparent py-3.5 outline-none"/></div></label>
                <label className="block text-sm font-medium text-slate-700">Password<div className="mt-2 flex items-center gap-3 rounded-xl border border-slate-200 px-4"><LockKeyhole size={18} className="text-slate-400"/><input required minLength={8} type="password" autoComplete="new-password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 8 characters" className="w-full bg-transparent py-3.5 outline-none"/></div></label>
                <label className="block text-sm font-medium text-slate-700">Confirm password<div className="mt-2 flex items-center gap-3 rounded-xl border border-slate-200 px-4"><ShieldCheck size={18} className="text-slate-400"/><input required minLength={8} type="password" autoComplete="new-password" value={confirmPassword} onChange={e=>setConfirmPassword(e.target.value)} placeholder="Re-enter your password" className="w-full bg-transparent py-3.5 outline-none"/></div></label>
                {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
                <button disabled={busy} className="w-full rounded-xl bg-slate-950 py-3.5 font-semibold text-white hover:bg-cyan-700 disabled:opacity-60">{busy?"Sending code…":"Send email OTP"}</button>
              </form>
            ) : (
              <form onSubmit={verifyOtpAndCreateAccount} className="mt-8 space-y-4">
                <div className="rounded-xl bg-cyan-50 p-4 text-sm text-cyan-900">Enter the 6-digit code sent to <strong>{email}</strong>. The code expires in 5 minutes.</div>
                <label className="block text-sm font-medium text-slate-700">Email verification code<input required inputMode="numeric" pattern="[0-9]{6}" maxLength={6} value={otp} onChange={e=>setOtp(e.target.value.replace(/\D/g,"").slice(0,6))} placeholder="000000" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-4 text-center text-2xl tracking-[0.5em] outline-none focus:border-cyan-500"/></label>
                {notice && <p className="text-sm text-emerald-700">{notice}</p>}
                {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
                <button disabled={busy || otp.length!==6} className="w-full rounded-xl bg-slate-950 py-3.5 font-semibold text-white hover:bg-cyan-700 disabled:opacity-60">{busy?"Verifying…":"Verify OTP & Create Account"}</button>
                <button type="button" onClick={()=>{setStep("details");setOtp("");setError("");}} className="w-full py-2 text-sm text-slate-500 hover:text-slate-900">Change details / resend code</button>
              </form>
            )}

            <p className="mt-7 text-center text-sm text-slate-500">{mode === "signup" ? "Already have an account?" : "New to Aurora Escapes?"}{" "}<button onClick={()=>switchMode(mode === "signup" ? "signin" : "signup")} className="font-semibold text-cyan-700 hover:text-cyan-900">{mode === "signup" ? "Sign in" : "Create an account"}</button></p>
            <p className="mt-6 text-center text-xs leading-5 text-slate-400">By continuing, you agree to use Aurora Escapes responsibly and keep your account credentials secure.</p>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Auth;
