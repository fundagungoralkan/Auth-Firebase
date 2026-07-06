import { type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Scene3D } from "./Scene3DLazy";

export function AuthShell({
  eyebrow,
  title,
  subtitle,
  altHref,
  altLabel,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle: string;
  altHref: "/login" | "/register";
  altLabel: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen grid md:grid-cols-2 grain">
      {/* Visual side */}
      <div className="relative min-h-[45vh] md:min-h-screen overflow-hidden order-first md:order-last">
        <Scene3D distance={6} overlay="light" />
        <div className="absolute inset-0 z-10 flex flex-col justify-between p-8 md:p-12">
          <div className="flex items-center justify-between">
            <Link to="/" className="font-display text-2xl">
              Ember<span className="text-accent">.</span>
            </Link>
            <Link to={altHref} className="btn-ghost text-sm">
              {altLabel} →
            </Link>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden md:block max-w-sm"
          >
            <p className="eyebrow mb-4">Manifesto</p>
            <p className="font-display text-2xl leading-tight">
              Authentication as an object worth touching — sculpted, warm, alive
              at the edges.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Form side */}
      <div className="relative flex items-center justify-center p-8 md:p-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-md"
        >
          <p className="eyebrow mb-6">{eyebrow}</p>
          <h1 className="font-display text-5xl md:text-6xl leading-[0.95] mb-4">
            {title}
          </h1>
          <p className="text-muted-foreground mb-12 max-w-sm">{subtitle}</p>
          {children}
        </motion.div>
      </div>
    </div>
  );
}
