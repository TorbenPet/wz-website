import type { ReactNode } from "react";

const AuthShell = ({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) => (
  <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f2f5ef] px-4 py-10 text-[#20372f]">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-60"
      style={{
        backgroundImage:
          "linear-gradient(135deg, transparent 0 49.8%, #dce7dc 49.9% 50.1%, transparent 50.2%), linear-gradient(45deg, transparent 0 49.8%, #e4ebe2 49.9% 50.1%, transparent 50.2%)",
        backgroundSize: "54px 54px",
        maskImage: "linear-gradient(to bottom right, black, transparent 72%)",
      }}
    />
    <section className="relative w-full max-w-[420px] rounded-xl border border-[#d8e1d7] bg-[#fbfcf9] px-6 py-8 shadow-[0_20px_60px_-40px_rgba(27,59,45,0.5)] sm:px-9 sm:py-10">
      <div className="mb-8 flex items-center gap-3">
        <div className="h-8 w-1 bg-[#082567]" />
        <div>
          <p className="text-[11px] text-[#00aeef] font-semibold uppercase tracking-[0.12em] ">
            WZ CRM / {eyebrow}
          </p>
          <h1 className="mt-1 text-[26px] font-semibold leading-tight tracking-normal">
            {title}
          </h1>
        </div>
      </div>
      {children}
    </section>
  </main>
);

export default AuthShell;
