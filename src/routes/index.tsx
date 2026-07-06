import { createFileRoute, Link } from "@tanstack/react-router";
import { useSelector } from "react-redux";
import { signOut, sendEmailVerification } from "firebase/auth";
import toast from "react-hot-toast";
import { motion } from "motion/react";
import { getFirebaseAuth } from "@/lib/firebase";
import type { RootState } from "@/lib/store";
import { Scene3D } from "@/components/Scene3DLazy";
import { UpdateProfile } from "@/components/UpdateProfile";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const auth = useSelector((s: RootState) => s.auth);
  const user = auth.user;

  if (!user) return <LandingUnauth />;
  return <Dashboard user={user} />;
}

function LandingUnauth() {
  return (
    <div className="relative min-h-screen overflow-hidden grain">
      <div className="absolute inset-0">
        <Scene3D distance={5.5} size={1.5} offset={[1.1, 0.4, 0]} overlay="heavy" />
      </div>
      <div className="relative z-10 flex min-h-screen flex-col">
        <header className="flex items-center justify-between p-6 md:p-10">
          <div className="font-display text-2xl">
            Ember<span className="text-accent">.</span>
          </div>
          <nav className="flex items-center gap-3">
            <Link to="/login" className="btn-ghost text-sm">Sign in</Link>
            <Link to="/register" className="btn-primary text-sm">Register</Link>
          </nav>
        </header>

        <main className="flex-1 flex items-center px-6 md:px-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <p className="eyebrow mb-6">Ember / Authentication</p>
            <h1 className="font-display text-6xl md:text-8xl leading-[0.9]">
              Enter a<br />
              <span className="italic text-accent">warmer</span> surface.
            </h1>
            <p className="mt-8 max-w-lg text-lg text-muted-foreground">
              An authentication experience sculpted like an object — dimensional,
              tactile, alive. Sign in to shape your presence.
            </p>
            <div className="mt-12 flex flex-wrap gap-3">
              <Link to="/register" className="btn-primary">Create an account →</Link>
              <Link to="/login" className="btn-ghost">I already have one</Link>
            </div>
          </motion.div>
        </main>

        <footer className="p-6 md:p-10 flex items-center justify-between text-xs text-muted-foreground">
          <span className="font-mono">© Ember — {new Date().getFullYear()}</span>
          <span className="font-mono">v1.0 / auth surface</span>
        </footer>
      </div>
    </div>
  );
}

function Dashboard({
  user,
}: {
  user: Exclude<RootState["auth"]["user"], false>;
}) {
  async function onLogout() {
    const a = getFirebaseAuth();
    if (a) await signOut(a);
    toast.success("Signed out");
  }

  async function onVerify() {
    const a = getFirebaseAuth();
    if (!a?.currentUser) return;
    try {
      await sendEmailVerification(a.currentUser);
      toast.success("Verification email sent");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed");
    }
  }

  const initials = (user.displayName || user.email || "??")
    .split(/[\s@.]/)
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase())
    .join("");

  return (
    <div className="min-h-screen">
      {/* Hero band with 3D */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 opacity-70">
          <Scene3D compact distance={9} overlay="heavy" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12 pt-8 pb-24 md:pb-32">
          <header className="flex items-center justify-between">
            <div className="font-display text-2xl">
              Ember<span className="text-accent">.</span>
            </div>
            <button onClick={onLogout} className="btn-ghost text-sm">
              Log out ↗
            </button>
          </header>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-20 md:mt-28 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-6 md:flex md:justify-between"
          >
            <div className="min-w-0">
              <p className="eyebrow mb-4">Signed in</p>
              <h1 className="font-display text-5xl md:text-7xl leading-[0.95] truncate">
                Hello, <span className="italic text-accent">
                  {user.displayName || user.email?.split("@")[0]}
                </span>.
              </h1>
              <p className="mt-4 text-muted-foreground font-mono text-sm truncate">
                {user.email}
                <span className="mx-3 opacity-40">/</span>
                uid: {user.uid.slice(0, 12)}…
              </p>
            </div>

            <div className="shrink-0 relative">
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt=""
                  className="h-24 w-24 md:h-32 md:w-32 rounded-full object-cover border border-border"
                />
              ) : (
                <div className="h-24 w-24 md:h-32 md:w-32 rounded-full grid place-items-center bg-surface border border-border font-display text-3xl md:text-4xl">
                  {initials}
                </div>
              )}
              <span
                className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-background"
                style={{
                  background: user.emailVerified
                    ? "oklch(0.78 0.18 145)"
                    : "var(--accent)",
                }}
                title={user.emailVerified ? "Verified" : "Unverified"}
              />
            </div>
          </motion.div>

          {!user.emailVerified && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-10 flex flex-wrap items-center gap-4 rounded-2xl border border-border bg-surface/60 backdrop-blur p-5"
            >
              <div className="flex-1 min-w-[220px]">
                <p className="font-display text-xl">Your email isn't verified yet.</p>
                <p className="text-sm text-muted-foreground">
                  Confirm ownership to unlock the full surface.
                </p>
              </div>
              <button onClick={onVerify} className="btn-primary text-sm">
                Send verification →
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Profile update */}
      <section className="mx-auto max-w-7xl px-6 md:px-12 py-20 md:py-28">
        <div className="mb-12 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-6 md:flex md:justify-between">
          <div className="min-w-0">
            <p className="eyebrow mb-3">§ 02 / Profile</p>
            <h2 className="font-display text-4xl md:text-5xl">Shape your presence.</h2>
          </div>
          <p className="text-muted-foreground text-sm max-w-xs shrink-0">
            Two forms. Two edges. Choose what you present to the surface.
          </p>
        </div>
        <UpdateProfile displayName={user.displayName} photoURL={user.photoURL} />
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 md:px-12 py-8 flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground font-mono">
          <span>© Ember — {new Date().getFullYear()}</span>
          <span>Auth surface v1.0 · Firebase</span>
        </div>
      </footer>
    </div>
  );
}
