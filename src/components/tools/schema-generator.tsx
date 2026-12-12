"use client";

import { useMemo, useState } from "react";
import { Plus, Trash2, ShieldCheck } from "lucide-react";
import {
  buildSchema,
  SCHEMA_FIELDS,
  SCHEMA_NOTES,
  toScriptTag,
  validateJsonLd,
  validateSchemaInput,
  type FaqPair,
  type SchemaField,
  type SchemaType,
  type SchemaValues,
} from "@/lib/tools/schema";
import {
  ActionButton,
  CopyButton,
  DownloadButton,
  ErrorBox,
  IssueList,
  LevelIcon,
  Panel,
  ResetButton,
  Segmented,
  SelectField,
  TextAreaField,
  TextField,
  Workspace,
} from "./tool-ui";

const TYPES: SchemaType[] = ["Organization", "LocalBusiness", "Article", "BlogPosting", "Service", "Product", "FAQPage"];
const initialValues = (): Record<SchemaType, SchemaValues> => ({
  Organization: {},
  LocalBusiness: { businessType: "LocalBusiness" },
  Article: {},
  BlogPosting: {},
  Service: {},
  Product: {},
  FAQPage: {},
});
const emptyFaq = (): FaqPair => ({ question: "", answer: "" });

export function SchemaGeneratorTool() {
  const [mode, setMode] = useState<"generate" | "validate">("generate");
  return (
    <div className="space-y-5">
      <Segmented
        label="Mode"
        value={mode}
        onChange={setMode}
        options={[
          { value: "generate", label: "Generate JSON-LD" },
          { value: "validate", label: "Validate existing JSON-LD" },
        ]}
      />
      {mode === "generate" ? <Generator /> : <Validator />}
    </div>
  );
}

function Generator() {
  const [type, setType] = useState<SchemaType>("Organization");
  const [all, setAll] = useState(initialValues);
  const [faqs, setFaqs] = useState<FaqPair[]>([emptyFaq()]);
  const values = all[type];
  const setValue = (key: string, value: string) => setAll((s) => ({ ...s, [type]: { ...s[type], [key]: value } }));

  const validation = useMemo(() => validateSchemaInput(type, values, faqs), [type, values, faqs]);
  const schema = useMemo(() => buildSchema(type, values, faqs), [type, values, faqs]);
  const json = useMemo(() => JSON.stringify(schema, null, 2), [schema]);
  const script = useMemo(() => toScriptTag(schema), [schema]);
  const syntax = useMemo(() => validateJsonLd(json), [json]);
  const errorCount = Object.keys(validation.errors).length;
  const fields = SCHEMA_FIELDS[type];
  const hasInput = type === "FAQPage" ? faqs.some((f) => f.question || f.answer) : Object.entries(values).some(([k, v]) => v && !(k === "businessType" && v === "LocalBusiness"));

  const reset = () => {
    setAll((s) => ({ ...s, [type]: initialValues()[type] }));
    if (type === "FAQPage") setFaqs([emptyFaq()]);
  };

  // Group fields under their optional section heading.
  const groups = fields.reduce<{ name: string; fields: SchemaField[] }[]>((acc, f) => {
    const name = f.group ?? "";
    const g = acc.find((x) => x.name === name);
    if (g) g.fields.push(f);
    else acc.push({ name, fields: [f] });
    return acc;
  }, []);

  return (
    <Workspace
      input={
        <Panel title="Details" actions={<ResetButton onReset={reset} disabled={!hasInput} label="Clear fields" />}>
          <div className="space-y-5">
            <SelectField
              label="Schema type"
              value={type}
              onChange={(e) => setType(e.target.value as SchemaType)}
              options={TYPES.map((t) => ({ value: t, label: t }))}
              hint={SCHEMA_NOTES[type]}
            />
            {type === "FAQPage" ? (
              <FaqEditor faqs={faqs} setFaqs={setFaqs} errors={validation.errors} />
            ) : (
              groups.map((g) => (
                <fieldset key={g.name || "main"} className="space-y-4">
                  {g.name && <legend className="mb-1 pt-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{g.name}</legend>}
                  {g.fields.map((f) => (
                    <SchemaInput key={`${type}-${f.key}`} field={f} value={values[f.key] ?? ""} onChange={(v) => setValue(f.key, v)} error={values[f.key]?.trim() ? validation.errors[f.key] : undefined} />
                  ))}
                </fieldset>
              ))
            )}
            <p className="text-xs text-muted-foreground">* Required. Empty fields are left out of the output — nothing is filled in for you.</p>
          </div>
        </Panel>
      }
      output={
        <>
          <Panel title="Validation">
            <div className="mb-4 flex flex-wrap gap-2 text-sm">
              <StatusChip ok={syntax.ok} label={syntax.ok ? "Valid JSON syntax" : "JSON syntax error"} />
              <StatusChip ok={errorCount === 0} label={errorCount === 0 ? "Required fields complete" : `${errorCount} field issue${errorCount > 1 ? "s" : ""}`} />
            </div>
            <IssueList
              items={[
                ...Object.entries(validation.errors).map(([k, msg]) => ({
                  level: "fail" as const,
                  message: k.startsWith("faq-") || k === "faqs" ? msg : `${fields.find((f) => f.key === k)?.label ?? k}: ${msg.replace(/^.*? is required\.$/, "required")}`,
                  key: k,
                })),
                ...validation.warnings.map((w) => ({ level: "info" as const, message: w, key: w })),
              ]}
              empty="All supplied values are valid."
            />
          </Panel>
          <Panel
            title="JSON-LD output"
            description={errorCount ? "Fix the issues above before publishing." : "Ready to paste into your page."}
            actions={
              <>
                <CopyButton text={script} label="Copy <script>" />
                <CopyButton text={json} label="Copy JSON" />
                <DownloadButton filename={`${type.toLowerCase()}-schema.json`} content={json} mime="application/ld+json" />
              </>
            }
          >
            <pre className="max-h-[32rem] overflow-auto rounded-2xl bg-muted/50 p-4 font-mono text-xs leading-relaxed" data-lenis-prevent>
              {script}
            </pre>
          </Panel>
        </>
      }
    />
  );
}

function StatusChip({ ok, label }: { ok: boolean; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs font-medium">
      <LevelIcon level={ok ? "pass" : "fail"} className="h-3.5 w-3.5" />
      {label}
    </span>
  );
}

function SchemaInput({ field, value, onChange, error }: { field: SchemaField; value: string; onChange: (v: string) => void; error?: string }) {
  const common = { label: field.label, hint: field.help, error, required: field.required, placeholder: field.placeholder };
  if (field.kind === "select") {
    return <SelectField {...common} value={value} onChange={(e) => onChange(e.target.value)} options={field.options ?? []} />;
  }
  if (field.kind === "textarea" || field.kind === "list" || field.kind === "urlList") {
    return <TextAreaField {...common} rows={field.kind === "textarea" ? 3 : 3} value={value} onChange={(e) => onChange(e.target.value)} />;
  }
  const type = field.kind === "url" ? "url" : field.kind === "email" ? "email" : field.kind === "tel" ? "tel" : field.kind === "date" ? "date" : "text";
  return (
    <TextField
      {...common}
      type={type}
      inputMode={field.kind === "number" ? "decimal" : undefined}
      value={value}
      onChange={(e) => onChange(field.kind === "currency" ? e.target.value.toUpperCase() : e.target.value)}
      maxLength={field.kind === "currency" ? 3 : undefined}
    />
  );
}

function FaqEditor({ faqs, setFaqs, errors }: { faqs: FaqPair[]; setFaqs: (f: FaqPair[]) => void; errors: Record<string, string> }) {
  const update = (i: number, key: keyof FaqPair, v: string) => setFaqs(faqs.map((f, idx) => (idx === i ? { ...f, [key]: v } : f)));
  return (
    <div className="space-y-4">
      {faqs.map((f, i) => (
        <div key={i} className="space-y-3 rounded-3xl border border-border p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Question {i + 1}</span>
            <button
              type="button"
              onClick={() => setFaqs(faqs.length > 1 ? faqs.filter((_, idx) => idx !== i) : [emptyFaq()])}
              aria-label={`Remove question ${i + 1}`}
              className="rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
          <TextField label="Question" value={f.question} onChange={(e) => update(i, "question", e.target.value)} error={(f.answer && errors[`faq-${i}-q`]) || undefined} />
          <TextAreaField label="Answer" rows={3} value={f.answer} onChange={(e) => update(i, "answer", e.target.value)} error={(f.question && errors[`faq-${i}-a`]) || undefined} />
        </div>
      ))}
      <ActionButton icon={Plus} onClick={() => setFaqs([...faqs, emptyFaq()])}>
        Add question
      </ActionButton>
    </div>
  );
}

function Validator() {
  const [input, setInput] = useState("");
  const result = useMemo(() => (input.trim() ? validateJsonLd(input) : null), [input]);
  const pretty = useMemo(() => {
    if (!result?.ok) return "";
    const m = input.trim().match(/^<script[^>]*>([\s\S]*)<\/script>$/i);
    try {
      return JSON.stringify(JSON.parse(m ? m[1] : input), null, 2);
    } catch {
      return "";
    }
  }, [input, result]);

  return (
    <Workspace
      input={
        <Panel title="Paste JSON-LD" actions={<ResetButton onReset={() => setInput("")} disabled={!input} />}>
          <TextAreaField
            label="JSON-LD or <script> block"
            mono
            rows={16}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={'{\n  "@context": "https://schema.org",\n  "@type": "Organization",\n  "name": "…"\n}'}
          />
        </Panel>
      }
      output={
        !result ? (
          <Panel>
            <div className="flex flex-col items-center py-10 text-center">
              <ShieldCheck className="h-8 w-8 text-icon" />
              <p className="mt-4 max-w-sm text-sm text-muted-foreground">Paste JSON-LD to check its JSON syntax and basic structure (@context and @type).</p>
            </div>
          </Panel>
        ) : result.ok ? (
          <>
            <Panel title="Result">
              <IssueList
                items={[
                  { level: "pass", message: `Valid JSON. Types found: ${result.types.join(", ") || "none"}.`, key: "ok" },
                  ...result.warnings.map((w) => ({ level: "warn" as const, message: w, key: w })),
                ]}
              />
              <p className="mt-4 text-xs text-muted-foreground">
                This checks syntax and JSON-LD shape only. To confirm rich-result eligibility, also run the page through Google&apos;s Rich Results Test.
              </p>
            </Panel>
            <Panel title="Formatted" actions={<CopyButton text={pretty} />}>
              <pre className="max-h-96 overflow-auto rounded-2xl bg-muted/50 p-4 font-mono text-xs leading-relaxed" data-lenis-prevent>
                {pretty}
              </pre>
            </Panel>
          </>
        ) : (
          <ErrorBox title="Not valid">
            <p>{result.error}</p>
            {result.line && (
              <p className="mt-2 font-mono text-xs">
                Line {result.line}, column {result.column}
              </p>
            )}
            {result.line && <ErrorContext text={input} line={result.line} />}
          </ErrorBox>
        )
      }
    />
  );
}

function ErrorContext({ text, line }: { text: string; line: number }) {
  const m = text.trim().match(/^<script[^>]*>([\s\S]*)<\/script>$/i);
  const lines = (m ? m[1].trim() : text.trim()).split("\n");
  const start = Math.max(0, line - 3);
  return (
    <pre className="mt-3 overflow-auto rounded-xl bg-background/60 p-3 font-mono text-xs leading-relaxed">
      {lines.slice(start, line + 1).map((l, i) => (
        <div key={i} className={start + i + 1 === line ? "bg-danger/15" : undefined}>
          <span className="mr-3 inline-block w-6 select-none text-right text-muted-foreground">{start + i + 1}</span>
          {l}
        </div>
      ))}
    </pre>
  );
}
