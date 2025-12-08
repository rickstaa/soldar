"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  onAuthStateChanged,
} from "firebase/auth";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { getFirebaseAuth, getFirebaseConfigStatus, getGoogleProvider } from "@/lib/firebase";
import { cn } from "@/lib/utils";

const highlights = [
  {
    title: "Composable media blocks",
    body: "Chain realtime video and audio building blocks into production flows fast.",
  },
  {
    title: "Pay as you grow",
    body: "Usage-based pricing so you only pay for the workloads you actually run.",
  },
  {
    title: "Full monitoring",
    body: "Job-level visibility with metrics, logs, and traces for every pipeline step.",
  },
  {
    title: "Decentralized resilience",
    body: "Deploy across the network automatically so uptime stays high under load.",
  },
];

type Mode = "login" | "signup";

type AuthPageInnerProps = {
  embedded?: boolean;
};

function AuthPageInner({ embedded = false }: AuthPageInnerProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialMode = useMemo<Mode>(() => {
    const param = searchParams?.get("mode");
    return param === "signup" ? "signup" : "login";
  }, [searchParams]);

  const [mode, setMode] = useState<Mode>(initialMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  const configStatus = getFirebaseConfigStatus();

  const handleEmailAuth = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setMessage(null);

    const auth = getFirebaseAuth();
    if (!auth) {
      setError("Firebase is not configured yet. Add your NEXT_PUBLIC_FIREBASE_* keys.");
      return;
    }

    setLoading(true);
    try {
      if (mode === "login") {
        await signInWithEmailAndPassword(auth, email, password);
        setMessage("Logged in successfully.");
        router.replace("/dashboard");
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
        setMessage("Account created and signed in.");
        router.replace("/dashboard");
      }
      router.replace("/dashboard");
    } catch (err) {
      const friendly = err instanceof Error ? err.message : "Something went wrong";
      setError(friendly);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    setError(null);
    setMessage(null);

    const auth = getFirebaseAuth();
    if (!auth) {
      setError("Firebase is not configured yet. Add your NEXT_PUBLIC_FIREBASE_* keys.");
      return;
    }

    setLoading(true);
    try {
      await signInWithPopup(auth, getGoogleProvider());
      setMessage("Signed in with Google.");
      router.replace("/dashboard");
      router.replace("/dashboard");
    } catch (err) {
      const friendly = err instanceof Error ? err.message : "Unable to sign in with Google";
      setError(friendly);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const auth = getFirebaseAuth();
    if (!auth) return;
    if (auth.currentUser) {
      router.replace("/dashboard");
    }
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) router.replace("/dashboard");
    });
    return () => unsub();
  }, [router]);

  useEffect(() => {
    const auth = getFirebaseAuth();
    if (!auth) return;
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        router.replace("/dashboard");
      }
    });
    return () => unsub();
  }, [router]);

  return (
    <div
      className={cn(
        "relative overflow-hidden text-white",
        embedded
          ? "min-h-[70vh]"
          : "min-h-screen bg-gradient-to-b from-[#060811] via-[#060a13] to-[#05060d]",
      )}
    >
      {!embedded && (
        <div className="pointer-events-none absolute inset-0 opacity-80">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.12),transparent_35%),radial-gradient(circle_at_80%_10%,rgba(59,130,246,0.14),transparent_30%),radial-gradient(circle_at_50%_70%,rgba(14,165,233,0.14),transparent_35%)]" />
          <div className="absolute inset-x-0 bottom-0 h-64 bg-[linear-gradient(180deg,rgba(5,6,13,0)_0%,rgba(5,6,13,0.8)_40%,rgba(5,6,13,1)_100%)]" />
        </div>
      )}

      <main
        className={cn(
          "relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center justify-center gap-8 px-4 pb-16 pt-10 sm:px-8 lg:flex-row lg:items-center lg:justify-center lg:gap-16",
          embedded ? "min-h-[0]" : "min-h-screen",
        )}
      >
        <section className="w-full lg:w-1/2">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200 shadow-sm shadow-black/20">
            <Sparkles className="h-4 w-4 text-sky-300" />
            <span>Realtime AI workspace</span>
          </div>
          {mode === "signup" ? (
            <>
              <h1 className="mt-4 text-4xl font-semibold leading-tight text-white sm:text-[44px] md:text-[48px]">
                Onboard users to realtime AI media in minutes.
              </h1>
              <p className="mt-3 max-w-2xl text-lg text-slate-300">
                Drop-in building blocks for realtime AI media apps—ready to auto-scale on your decentralized network.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {highlights.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 rounded-2xl border border-white/8 bg-white/5 p-4 shadow-[0_12px_38px_-30px_rgba(0,0,0,0.9)]"
                  >
                    <ShieldCheck className="mt-0.5 h-5 w-5 text-sky-300" />
                    <div>
                      <p className="font-semibold text-white">{item.title}</p>
                      <p className="text-sm text-slate-300">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200">
                <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                <span>Ready to drop into your webapp</span>
              </div>
            </>
          ) : (
            <>
              <h1 className="mt-4 text-4xl font-semibold leading-tight text-white sm:text-[44px] md:text-[48px]">
                Welcome back.
              </h1>
              <p className="mt-3 max-w-2xl text-lg text-slate-300">
                Continue your realtime AI workflows and pick up where you left off—pipelines, jobs, and monitoring are waiting.
              </p>
              <div className="mt-6 rounded-2xl border border-white/8 bg-white/5 px-4 py-4 text-sm text-slate-200 shadow-[0_12px_38px_-30px_rgba(0,0,0,0.9)]">
                <p className="font-semibold text-white">Resume in one click</p>
                <p className="text-slate-300">We saved your last sessions and deployments so you can jump straight into your media stack.</p>
              </div>
            </>
          )}
        </section>

        <section className="w-full lg:w-1/2">
          <div className="relative overflow-hidden rounded-3xl border border-white/8 bg-[#0b0f17]/80 shadow-[0_30px_70px_-50px_rgba(0,0,0,0.9)] backdrop-blur">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.08),transparent_45%),radial-gradient(circle_at_80%_10%,rgba(59,130,246,0.08),transparent_40%)]" />
            <div className="relative p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-slate-200">Welcome</p>
                  <h2 className="text-2xl font-semibold text-white">
                    {mode === "login" ? "Log in" : "Create your account"}
                  </h2>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-1 text-xs text-slate-400">
                <button
                  type="button"
                  onClick={() => setMode("login")}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition ${mode === "login" ? "bg-white/10 text-white" : "text-slate-300 hover:text-white"}`}
                >
                  Log in
                </button>
                <button
                  type="button"
                  onClick={() => setMode("signup")}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition ${mode === "signup" ? "bg-white/10 text-white" : "text-slate-300 hover:text-white"}`}
                >
                  Sign up
                </button>
              </div>

              {configStatus.missingKeys.length > 0 && (
                <div className="mt-4 rounded-2xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-100">
                  <p className="font-semibold text-amber-50">Firebase config needed</p>
                  <p className="text-amber-100/90">
                    Add these env vars to run auth: {configStatus.missingKeys.join(", ")}
                  </p>
                </div>
              )}

              <div className="mt-6 space-y-6">
                <div className="grid gap-4">
                  <Button
                    type="button"
                    variant="secondary"
                    className="w-full justify-center rounded-xl border border-white/10 bg-white/10 text-white hover:bg-white/15"
                    onClick={handleGoogleAuth}
                    disabled={loading}
                  >
                    {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FcGoogle className="mr-2 h-4 w-4" />}
                    Continue with Google
                  </Button>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <div className="h-px flex-1 bg-white/10" />
                  <span>or continue with email</span>
                  <div className="h-px flex-1 bg-white/10" />
                </div>

                <form className="flex flex-col gap-6" onSubmit={handleEmailAuth}>
                  <label className="flex flex-col gap-2.5 text-sm text-slate-200">
                    <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-300">
                      <Mail className="h-4 w-4" /> Email
                    </span>
                    <Input
                      required
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </label>

                  <label className="flex flex-col gap-2.5 text-sm text-slate-200">
                    <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-300">
                      <Lock className="h-4 w-4" /> Password
                    </span>
                    <Input
                      required
                      type="password"
                      minLength={8}
                      autoComplete={mode === "login" ? "current-password" : "new-password"}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </label>

                  <Button
                    type="submit"
                    className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 via-sky-500 to-blue-600 text-slate-950 shadow-lg shadow-sky-500/25 transition hover:from-sky-300 hover:to-blue-500"
                    disabled={loading}
                  >
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
                    {mode === "login" ? "Log in" : "Create account"}
                  </Button>
                </form>

                {mode === "signup" && (
                  <p className="text-xs text-slate-400">
                    By continuing you agree to the <Link href="#" className="text-sky-300 hover:text-sky-200">Terms</Link> and
                    <Link href="#" className="ml-1 text-sky-300 hover:text-sky-200">Privacy Policy</Link>.
                  </p>
                )}

                {(error || message) && (
                  <div
                    className={`rounded-2xl border px-4 py-3 text-sm ${
                      error
                        ? "border-red-400/40 bg-red-500/10 text-red-100"
                        : "border-emerald-400/40 bg-emerald-500/10 text-emerald-50"
                    }`}
                  >
                    {error ?? message}
                  </div>
                )}

                <div className="flex items-center justify-between text-xs text-slate-400">
                  <Link href="/" className="inline-flex items-center gap-1 text-slate-300 hover:text-white">
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Back to home
                  </Link>
                  <Link
                    href={mode === "login" ? "/auth?mode=signup" : "/auth?mode=login"}
                    className="text-sky-300 hover:text-sky-200"
                  >
                    {mode === "login" ? "Need an account?" : "Have an account?"}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#060811] text-white" />}>
      <AuthPageInner />
    </Suspense>
  );
}

export { AuthPageInner };
