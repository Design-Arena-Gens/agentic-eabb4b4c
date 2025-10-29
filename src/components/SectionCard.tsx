import { PropsWithChildren } from "react";
import clsx from "clsx";

interface SectionCardProps {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  className?: string;
}

export function SectionCard({
  title,
  description,
  actions,
  className,
  children
}: PropsWithChildren<SectionCardProps>) {
  return (
    <section
      className={clsx(
        "relative flex h-full flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-card",
        "focus-within:ring-2 focus-within:ring-accent focus-within:ring-offset-2 focus-within:ring-offset-white",
        className
      )}
      aria-labelledby={`${title.replace(/\s+/g, "-").toLowerCase()}-heading`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2
            id={`${title.replace(/\s+/g, "-").toLowerCase()}-heading`}
            className="text-xl font-semibold text-slate-800"
          >
            {title}
          </h2>
          {description ? (
            <p className="mt-1 text-sm text-slate-500">{description}</p>
          ) : null}
        </div>
        {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
      </div>

      <div className="flex flex-1 flex-col gap-4" aria-live="polite">
        {children}
      </div>
    </section>
  );
}
