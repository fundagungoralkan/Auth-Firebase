import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import toast from "react-hot-toast";
import { getFirebaseAuth } from "@/lib/firebase";
import { AuthShell } from "@/components/AuthShell";
import { FloatField } from "@/components/FloatField";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Register — Ember" },
      { name: "description", content: "Create an Ember account." },
    ],
  }),
  component: RegisterPage,
});

function RegisterPage() {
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
      await createUserWithEmailAndPassword(auth, email, password);
      toast.success("Account created");
      nav({ to: "/" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthShell
      eyebrow="Chapter I — Arrival"
      title={<>Begin your<br />descent.</>}
      subtitle="A new account. A new surface to shape. Two fields and you're through."
      altHref="/login"
      altLabel="Have an account? Sign in"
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
          label="Password (min 6 characters)"
          type="password"
          autoComplete="new-password"
          minLength={6}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <div className="flex items-center justify-between pt-4">
          <button className="btn-primary" disabled={busy}>
            {busy ? "Creating…" : "Create account →"}
          </button>
          <Link to="/login" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Sign in instead
          </Link>
        </div>
      </form>
    </AuthShell>
  );
}
