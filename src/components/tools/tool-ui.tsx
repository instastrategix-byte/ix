"use client";

import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import {
  Check,
  Copy,
  Download,
  RotateCcw,
  CircleCheck,
  TriangleAlert,
  CircleX,
  Info,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ─── Layout ─────────────────────────────────────────────────────────── */

export function Panel({
  title,
  description,
  actions,
  children,
  className,
  as: Tag = "section",
}: {
  title?: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  as?: "section" | "div";
}) {
  return (
    <Tag className={cn("glass-card p-5 sm:p-7", className)}>
      {(title || actions) && (
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            {title && <h2 className="text-base font-semibold tracking-tight sm:text-lg">{title}</h2>}
            {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
          </div>
          {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        </div>
      )}
      {children}
    </Tag>
  );
}

/** Two-column input/output workspace that stacks on mobile. */
export function Workspace({ input, output, className }: { input: ReactNode; output: ReactNode; className?: string }) {
  return (
    <div className={cn("grid gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start", className)}>
      <div className="space-y-5 lg:sticky lg:top-28">{input}</div>
      <div className="space-y-5" aria-live="polite">
        {output}
      </div>
    </div>
  );
}

/* ─── Form controls ──────────────────────────────────────────────────── */

const controlBase =
  "field";

type FieldProps = {
  label: string;
  hint?: ReactNode;
  error?: string;
  required?: boolean;
  aside?: ReactNode;
  className?: string;
  children: (props: { id: string; describedBy?: string; invalid: boolean }) => ReactNode;
};

export function Field({ label, hint, error, required, aside, className, children }: FieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errId = error ? `${id}-err` : undefined;
  const describedBy = [hintId, errId].filter(Boolean).join(" ") || undefined;
  return (
    <div className={cn("space-y-1.5", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium">
          {label}
          {required && (
            <span className="ml-0.5 text-muted-foreground" aria-hidden>
              *
            </span>
          )}
        </label>
        {aside && <span className="text-xs tabular-nums text-muted-foreground">{aside}</span>}
      </div>
      {children({ id, describedBy, invalid: !!error })}
      {hint && !error && (
        <p id={hintId} className="text-xs leading-relaxed text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={errId} role="alert" className="text-xs font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

type InputExtra = Omit<React.InputHTMLAttributes<HTMLInputElement>, "children">;
type TextareaExtra = Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "children">;

export function TextField({
  label,
  hint,
  error,
  required,
  aside,
  className,
  ...input
}: Omit<FieldProps, "children"> & InputExtra) {
  return (
    <Field label={label} hint={hint} error={error} required={required} aside={aside} className={className}>
      {({ id, describedBy, invalid }) => (
        <input
          id={id}
          aria-describedby={describedBy}
          aria-invalid={invalid || undefined}
          required={required}
          className={cn(controlBase, "h-11", invalid && "border-danger/60")}
          {...input}
        />
      )}
    </Field>
  );
}

export function TextAreaField({
  label,
  hint,
  error,
  required,
  aside,
  className,
  rows = 6,
  mono,
  ...input
}: Omit<FieldProps, "children"> & TextareaExtra & { mono?: boolean }) {
  return (
    <Field label={label} hint={hint} error={error} required={required} aside={aside} className={className}>
      {({ id, describedBy, invalid }) => (
        <textarea
          id={id}
          rows={rows}
          aria-describedby={describedBy}
          aria-invalid={invalid || undefined}
          required={required}
          data-lenis-prevent
          spellCheck={mono ? false : undefined}
          className={cn(
            controlBase,
            "resize-y py-3 leading-relaxed",
            mono && "font-mono text-[13px]",
            invalid && "border-danger/60"
          )}
          {...input}
        />
      )}
    </Field>
  );
}

export function SelectField({
  label,
  hint,
  error,
  required,
  className,
  options,
  ...select
}: Omit<FieldProps, "children"> &
  Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "children"> & { options: { value: string; label: string }[] }) {
  return (
    <Field label={label} hint={hint} error={error} required={required} className={className}>
      {({ id, describedBy, invalid }) => (
        <select
          id={id}
          aria-describedby={describedBy}
          aria-invalid={invalid || undefined}
          className={cn(controlBase, "h-11 cursor-pointer")}
          {...select}
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      )}
    </Field>
  );
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="inline-flex cursor-pointer select-none items-center gap-3 text-sm">
      <input type="checkbox" className="peer sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span
        aria-hidden
        className="relative h-6 w-10 rounded-full border border-border bg-muted transition-colors after:absolute after:left-0.5 after:top-0.5 after:h-[18px] after:w-[18px] after:rounded-full after:bg-muted-foreground after:transition-all peer-checked:bg-foreground peer-checked:after:translate-x-4 peer-checked:after:bg-background peer-focus-visible:ring-2 peer-focus-visible:ring-ring"
      />
      {label}
    </label>
  );
}

/** Pill-style segmented control (radio group semantics). */
export function Segmented<T extends string>({
  value,
  onChange,
  options,
  label,
  className,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
  label: string;
  className?: string;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (i + (e.key === "ArrowRight" ? 1 : -1) + options.length) % options.length;
    onChange(options[next].value);
    refs.current[next]?.focus();
  };
  return (
    <div role="radiogroup" aria-label={label} className={cn("inline-flex flex-wrap gap-1 rounded-full border border-border bg-muted/40 p-1", className)}>
      {options.map((o, i) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            onKeyDown={(e) => onKey(e, i)}
            onClick={() => onChange(o.value)}
            className={cn(
              "relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              active ? "text-background" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {active && (
              <span className="absolute inset-0 rounded-full bg-foreground" />
            )}
            <span className="relative">{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ─── Buttons ────────────────────────────────────────────────────────── */

const actionBtn =
  "inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-3.5 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40";

async function writeClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through */
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export function CopyButton({ text, label = "Copy", className, disabled }: { text: string; label?: string; className?: string; disabled?: boolean }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);
  const onClick = async () => {
    const ok = await writeClipboard(text);
    setState(ok ? "copied" : "failed");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 1800);
  };
  return (
    <button type="button" onClick={onClick} disabled={disabled || !text} className={cn(actionBtn, className)}>
      {state === "copied" ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
      <span aria-live="polite">{state === "copied" ? "Copied" : state === "failed" ? "Copy failed" : label}</span>
    </button>
  );
}

export function downloadFile(filename: string, content: string, mime = "text/plain") {
  const blob = new Blob([content], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function DownloadButton({
  filename,
  content,
  mime,
  label = "Download",
  disabled,
}: {
  filename: string;
  content: string | (() => string);
  mime?: string;
  label?: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => downloadFile(filename, typeof content === "function" ? content() : content, mime)}
      className={actionBtn}
    >
      <Download className="h-3.5 w-3.5" />
      {label}
    </button>
  );
}

export function ResetButton({ onReset, disabled, label = "Reset" }: { onReset: () => void; disabled?: boolean; label?: string }) {
  return (
    <button type="button" onClick={onReset} disabled={disabled} className={actionBtn}>
      <RotateCcw className="h-3.5 w-3.5" />
      {label}
    </button>
  );
}

export function ActionButton({
  children,
  onClick,
  disabled,
  variant = "outline",
  icon: Icon,
  type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: "outline" | "solid";
  icon?: LucideIcon;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        actionBtn,
        variant === "solid" && "border-foreground bg-foreground text-background hover:bg-foreground/90"
      )}
    >
      {Icon && <Icon className="h-3.5 w-3.5" />}
      {children}
    </button>
  );
}

/* ─── Status & results ───────────────────────────────────────────────── */

export type Level = "pass" | "warn" | "fail" | "info" | "error" | "warning";

const levelStyles: Record<"pass" | "warn" | "fail" | "info", { icon: LucideIcon; cls: string; label: string }> = {
  pass: { icon: CircleCheck, cls: "text-success", label: "Pass" },
  warn: { icon: TriangleAlert, cls: "text-warning", label: "Warning" },
  fail: { icon: CircleX, cls: "text-danger", label: "Problem" },
  info: { icon: Info, cls: "text-muted-foreground", label: "Note" },
};

export function normaliseLevel(l: Level): "pass" | "warn" | "fail" | "info" {
  if (l === "error") return "fail";
  if (l === "warning") return "warn";
  return l;
}

export function LevelIcon({ level, className }: { level: Level; className?: string }) {
  const s = levelStyles[normaliseLevel(level)];
  return <s.icon className={cn("h-4 w-4 shrink-0", s.cls, className)} aria-label={s.label} role="img" />;
}

export function IssueList({
  items,
  empty = "No issues found.",
}: {
  items: { level: Level; message: ReactNode; meta?: ReactNode; key?: string }[];
  empty?: string;
}) {
  if (items.length === 0) {
    return (
      <p className="flex items-center gap-2 rounded-2xl border border-border bg-muted/30 px-4 py-3 text-sm">
        <LevelIcon level="pass" /> {empty}
      </p>
    );
  }
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li
          key={item.key ?? i}
          className="flex items-start gap-3 rounded-2xl border border-border bg-muted/20 px-4 py-3 text-sm leading-relaxed"
        >
          <LevelIcon level={item.level} className="mt-0.5" />
          <div className="min-w-0 flex-1 break-words">
            {item.message}
            {item.meta && <div className="mt-0.5 text-xs text-muted-foreground">{item.meta}</div>}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Stat({
  label,
  value,
  hint,
  emphasis,
  tone,
}: {
  label: string;
  value: ReactNode;
  hint?: ReactNode;
  emphasis?: boolean;
  tone?: "positive" | "negative" | "neutral";
}) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-border p-4 sm:p-5",
        emphasis ? "bg-foreground text-background" : "bg-muted/25"
      )}
    >
      <div className={cn("text-xs font-medium uppercase tracking-wider", emphasis ? "text-background/60" : "text-muted-foreground")}>
        {label}
      </div>
      <div
        className={cn(
          "mt-1.5 font-display text-2xl font-semibold tabular-nums tracking-tight sm:text-3xl",
          tone === "positive" && !emphasis && "text-success",
          tone === "negative" && !emphasis && "text-danger"
        )}
      >
        {value}
      </div>
      {hint && <div className={cn("mt-1 text-xs leading-relaxed", emphasis ? "text-background/60" : "text-muted-foreground")}>{hint}</div>}
    </div>
  );
}

/** Horizontal meter with a recommended band. */
export function Meter({
  value,
  max,
  goodMin,
  goodMax,
  label,
  valueLabel,
}: {
  value: number;
  max: number;
  goodMin?: number;
  goodMax?: number;
  label: string;
  valueLabel?: string;
}) {
  const pct = Math.min(100, (value / max) * 100);
  const over = goodMax !== undefined && value > goodMax;
  const under = goodMin !== undefined && value < goodMin;
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-xs">
        <span className="font-medium text-muted-foreground">{label}</span>
        <span className={cn("tabular-nums", over ? "text-danger" : under ? "text-warning" : "text-foreground")}>
          {valueLabel ?? value}
        </span>
      </div>
      <div
        className="relative h-2 overflow-hidden rounded-full bg-muted"
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={Math.round(value)}
      >
        {goodMin !== undefined && goodMax !== undefined && (
          <div
            className="absolute inset-y-0 bg-foreground/10"
            style={{ left: `${(goodMin / max) * 100}%`, width: `${((goodMax - goodMin) / max) * 100}%` }}
          />
        )}
        <div
          className={cn("absolute inset-y-0 left-0 rounded-full transition-[width] duration-300", over ? "bg-danger" : under ? "bg-warning" : "bg-foreground")}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function EmptyState({ icon: Icon, title, description, action }: { icon: LucideIcon; title: string; description: string; action?: ReactNode }) {
  return (
    <div className="glass-card flex flex-col items-center justify-center px-6 py-14 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl icon-tile text-icon">
        <Icon className="h-6 w-6" />
      </span>
      <h2 className="mt-5 text-base font-semibold">{title}</h2>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function ErrorBox({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div role="alert" className="rounded-3xl border border-danger/30 bg-danger/5 p-5">
      <div className="flex items-center gap-2 text-sm font-semibold text-danger">
        <CircleX className="h-4 w-4" /> {title}
      </div>
      <div className="mt-2 text-sm leading-relaxed text-foreground/80">{children}</div>
    </div>
  );
}

/** Collapsible "how was this calculated" explanation. */
export function Explain({ title = "How this is calculated", children }: { title?: string; children: ReactNode }) {
  return (
    <details className="group rounded-2xl border border-border bg-muted/20 px-4 py-3 text-sm [&_summary::-webkit-details-marker]:hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        {title}
        <span className="text-muted-foreground transition-transform group-open:rotate-45" aria-hidden>
          +
        </span>
      </summary>
      <div className="mt-3 space-y-2 leading-relaxed text-muted-foreground">{children}</div>
    </details>
  );
}

export function Formula({ children }: { children: ReactNode }) {
  return <code className="block rounded-xl bg-muted/60 px-3 py-2 font-mono text-xs text-foreground">{children}</code>;
}

/* ─── Hooks ──────────────────────────────────────────────────────────── */

/** Debounce a fast-changing value (e.g. large pasted text) to keep typing smooth. */
export function useDebounced<T>(value: T, delay = 250): [T, boolean] {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return [debounced, debounced !== value];
}

export function useFileText(onText: (text: string, name: string) => void, maxBytes = 10 * 1024 * 1024) {
  const [error, setError] = useState<string | null>(null);
  const handle = useCallback(
    (file: File | undefined) => {
      setError(null);
      if (!file) return;
      if (file.size > maxBytes) {
        setError(`File is larger than ${Math.round(maxBytes / 1024 / 1024)} MB.`);
        return;
      }
      file
        .text()
        .then((t) => onText(t, file.name))
        .catch(() => setError("Could not read that file."));
    },
    [onText, maxBytes]
  );
  return { handle, error };
}

export function fmtNumber(n: number | null | undefined, digits = 2): string {
  if (n === null || n === undefined || !Number.isFinite(n)) return "—";
  return n.toLocaleString("en-US", { maximumFractionDigits: digits, minimumFractionDigits: 0 });
}
