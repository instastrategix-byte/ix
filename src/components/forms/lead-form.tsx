"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid email"),
  goal: z.string().min(5, "Tell us your goal"),
});

type FormValues = z.infer<typeof schema>;
type Status = "idle" | "loading" | "success" | "error";

const inputClass =
  "field py-3";

/** Compact lead capture used on Pricing and Careers pages. API-ready. */
export function LeadForm({ cta = "Get a proposal" }: { cta?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    setStatus("loading");
    try {
      await new Promise((r) => setTimeout(r, 1100));
      if (!values.email) throw new Error("failed");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="glass-card flex flex-col items-center p-8 text-center">
        <CheckCircle2 className="h-10 w-10" />
        <p className="mt-3 font-semibold">Thanks — proposal on the way.</p>
        <p className="mt-1 text-sm text-muted-foreground">
          We&apos;ll be in touch within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="glass-card space-y-4 p-8" noValidate>
      <div>
        <input className={inputClass} placeholder="Your name" {...register("name")} />
        {errors.name && <p className="mt-1 text-xs text-danger">{errors.name.message}</p>}
      </div>
      <div>
        <input className={inputClass} type="email" placeholder="Work email" {...register("email")} />
        {errors.email && <p className="mt-1 text-xs text-danger">{errors.email.message}</p>}
      </div>
      <div>
        <textarea
          rows={3}
          className={`${inputClass} resize-none`}
          placeholder="What's your main growth goal?"
          {...register("goal")}
        />
        {errors.goal && <p className="mt-1 text-xs text-danger">{errors.goal.message}</p>}
      </div>
      {status === "error" && (
        <p className="flex items-center gap-2 text-sm text-danger">
          <AlertCircle className="h-4 w-4" /> Something went wrong. Try again.
        </p>
      )}
      <Button type="submit" className="w-full" disabled={status === "loading"}>
        {status === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : cta}
      </Button>
    </form>
  );
}
