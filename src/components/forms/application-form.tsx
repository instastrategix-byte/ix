"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { jobs } from "@/data/careers";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid email"),
  role: z.string().min(1, "Select a role"),
  portfolio: z.string().url("Enter a valid URL").or(z.literal("")),
  message: z.string().min(10, "Tell us why you're a fit (10+ characters)"),
});

type FormValues = z.infer<typeof schema>;
type Status = "idle" | "loading" | "success" | "error";

const inputClass =
  "field py-3";

export function ApplicationForm() {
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
      <div className="glass-card flex flex-col items-center p-10 text-center">
        <CheckCircle2 className="h-12 w-12" />
        <h3 className="mt-4 text-xl font-semibold">Application received</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Thanks for applying — if there&apos;s a fit, we&apos;ll reach out within a week.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="glass-card space-y-5 p-8" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <input className={inputClass} placeholder="Full name" {...register("name")} />
          {errors.name && <p className="mt-1 text-xs text-danger">{errors.name.message}</p>}
        </div>
        <div>
          <input className={inputClass} type="email" placeholder="Email" {...register("email")} />
          {errors.email && <p className="mt-1 text-xs text-danger">{errors.email.message}</p>}
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <select className={inputClass} defaultValue="" {...register("role")}>
            <option value="" disabled>
              Role you&apos;re applying for
            </option>
            {jobs.map((job) => (
              <option key={job.slug} value={job.title}>
                {job.title}
              </option>
            ))}
          </select>
          {errors.role && <p className="mt-1 text-xs text-danger">{errors.role.message}</p>}
        </div>
        <div>
          <input
            className={inputClass}
            placeholder="Portfolio / LinkedIn URL"
            {...register("portfolio")}
          />
          {errors.portfolio && (
            <p className="mt-1 text-xs text-danger">{errors.portfolio.message}</p>
          )}
        </div>
      </div>
      <div>
        <textarea
          rows={5}
          className={`${inputClass} resize-none`}
          placeholder="Why are you a great fit?"
          {...register("message")}
        />
        {errors.message && <p className="mt-1 text-xs text-danger">{errors.message.message}</p>}
      </div>
      {status === "error" && (
        <p className="flex items-center gap-2 text-sm text-danger">
          <AlertCircle className="h-4 w-4" /> Something went wrong. Please try again.
        </p>
      )}
      <Button type="submit" size="lg" className="w-full" disabled={status === "loading"}>
        {status === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
          </>
        ) : (
          "Submit application"
        )}
      </Button>
    </form>
  );
}
