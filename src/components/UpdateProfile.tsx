import { useState, type FormEvent } from "react";
import { updateProfile, updatePassword } from "firebase/auth";
import toast from "react-hot-toast";
import { motion } from "motion/react";
import { getFirebaseAuth } from "@/lib/firebase";
import { store, login } from "@/lib/store";
import { FloatField } from "./FloatField";

export function UpdateProfile({
  displayName,
  photoURL,
}: {
  displayName: string | null;
  photoURL: string | null;
}) {
  const [name, setName] = useState(displayName ?? "");
  const [photo, setPhoto] = useState(photoURL ?? "");
  const [password, setPassword] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPass, setSavingPass] = useState(false);

  async function onProfile(e: FormEvent) {
    e.preventDefault();
    const auth = getFirebaseAuth();
    if (!auth?.currentUser) return;
    setSavingProfile(true);
    try {
      await updateProfile(auth.currentUser, {
        displayName: name || null,
        photoURL: photo || null,
      });
      const u = auth.currentUser;
      store.dispatch(
        login({
          uid: u.uid,
          email: u.email,
          displayName: u.displayName,
          photoURL: u.photoURL,
          emailVerified: u.emailVerified,
        }),
      );
      toast.success("Profile updated");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed");
    } finally {
      setSavingProfile(false);
    }
  }

  async function onPassword(e: FormEvent) {
    e.preventDefault();
    const auth = getFirebaseAuth();
    if (!auth?.currentUser || !password) return;
    setSavingPass(true);
    try {
      await updatePassword(auth.currentUser, password);
      setPassword("");
      toast.success("Password updated");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed");
    } finally {
      setSavingPass(false);
    }
  }

  return (
    <div className="grid gap-10 md:grid-cols-2">
      <motion.form
        onSubmit={onProfile}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="rounded-2xl border border-border bg-surface/40 p-8 backdrop-blur"
      >
        <p className="eyebrow mb-6">01 — Identity</p>
        <h3 className="font-display text-3xl mb-8">Refine your presence.</h3>
        <div className="space-y-6">
          <FloatField
            id="displayName"
            label="Display name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <FloatField
            id="photoURL"
            label="Avatar URL"
            value={photo}
            onChange={(e) => setPhoto(e.target.value)}
          />
        </div>
        <button className="btn-primary mt-8" disabled={savingProfile}>
          {savingProfile ? "Saving…" : "Save identity"}
        </button>
      </motion.form>

      <motion.form
        onSubmit={onPassword}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="rounded-2xl border border-border bg-surface/40 p-8 backdrop-blur"
      >
        <p className="eyebrow mb-6">02 — Security</p>
        <h3 className="font-display text-3xl mb-8">Rotate your key.</h3>
        <FloatField
          id="newpass"
          label="New password"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="btn-primary mt-8" disabled={savingPass || !password}>
          {savingPass ? "Updating…" : "Update password"}
        </button>
      </motion.form>
    </div>
  );
}
