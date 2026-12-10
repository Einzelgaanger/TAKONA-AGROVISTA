import { Leaf, ShieldCheck } from "lucide-react";

interface AuthShellProps {
  title: string;
  subtitle: string;
  banner?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export default function AuthShell({
  title,
  subtitle,
  banner,
  children,
  footer,
}: AuthShellProps) {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-950 via-[#07261e] to-slate-950 px-4 py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-1/4 h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl"
      />

      <div className="relative w-full max-w-md">
        <div className="text-center mb-7">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-200 mb-5">
            <ShieldCheck className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
            Takona Agrovista &middot; Export Operations
          </div>
          <div className="mx-auto flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-800 text-white shadow-lg shadow-emerald-950/60 ring-1 ring-white/15">
            <Leaf className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-white tracking-tight">
            {title}
          </h1>
          <p className="mt-1.5 text-sm text-emerald-100/70">{subtitle}</p>
        </div>

        {banner && <div className="mb-5">{banner}</div>}

        <div className="rounded-3xl border border-white/10 bg-slate-900/85 backdrop-blur-md p-6 sm:p-8 shadow-2xl">
          {children}
          {footer && <div className="mt-6 pt-5 border-t border-white/10">{footer}</div>}
        </div>
      </div>
    </div>
  );
}
