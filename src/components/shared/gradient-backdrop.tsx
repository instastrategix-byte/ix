import { cn } from "@/lib/utils";

/** Ambient animated gradient + grid backdrop. Purely decorative. */
export function GradientBackdrop({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}
    >
      <div className="absolute inset-0 bg-grid-light bg-[size:64px_64px] opacity-70 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)] dark:bg-grid-dark" />
      <div className="absolute left-1/2 top-[-10%] h-[520px] w-[820px] -translate-x-1/2 animate-float rounded-full bg-gradient-to-br from-[#DADCDF]/70 via-[#ECEDEE]/40 to-transparent blur-3xl dark:from-white/[0.06] dark:via-white/[0.03]" />
      <div className="absolute right-[-5%] top-1/3 h-96 w-96 animate-float rounded-full bg-gradient-to-br from-[#C7C9CC]/45 to-transparent blur-3xl [animation-delay:-3s] dark:from-white/[0.05]" />
    </div>
  );
}
