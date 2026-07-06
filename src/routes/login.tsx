import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import toast from "react-hot-toast";
import { getFirebaseAuth } from "@/lib/firebase";
import { AuthShell } from "@/components/AuthShell";
import { FloatField } from "@/components/FloatField";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in — Ember" },
      { name: "description", content: "Sign in to Ember." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const auth = getFirebaseAuth();
    if (!auth) {
      toast.error("Auth not configured");
      return;
    }
    setBusy(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast.success("Welcome back");
      nav({ to: "/" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Sign in failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthShell
      eyebrow="Chapter II — Return"
      title={<>Welcome<br />back.</>}
      subtitle="Slide back into the surface. Your presence is waiting."
      altHref="/register"
      altLabel="No account? Register"
    >
      <form onSubmit={onSubmit} className="space-y-8">
        <FloatField
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <FloatField
          id="password"
          label="Password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <div className="flex items-center justify-between pt-4">
          <button className="btn-primary" disabled={busy}>
            {busy ? "Entering…" : "Sign in →"}
          </button>
          <Link to="/register" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Create account
          </Link>
        </div>
      </form>
    </AuthShell>
  );
}
