import { ArrowUpRight } from "lucide-react";

type Props = {
  children: React.ReactNode;
  href?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  variant?: "solid" | "ghost" | "dark";
  className?: string;
};

const styles = {
  solid: { base: "bg-oro text-nero", fill: "bg-avorio", hover: "group-hover:text-nero" },
  ghost: { base: "border border-avorio/50 text-avorio", fill: "bg-avorio", hover: "group-hover:text-nero" },
  dark: { base: "border border-nero/40 text-nero", fill: "bg-nero", hover: "group-hover:text-avorio" },
};

export default function Cta({ children, href, type = "button", disabled, variant = "solid", className = "" }: Props) {
  const s = styles[variant];
  const cls = `group relative inline-flex items-center justify-center gap-3 overflow-hidden px-8 py-4 text-[0.72rem] font-medium uppercase tracking-[0.28em] transition-colors duration-500 disabled:opacity-60 ${s.base} ${className}`;
  const inner = (
    <>
      <span aria-hidden className={`absolute inset-0 -translate-x-full transition-transform duration-500 ease-out group-hover:translate-x-0 ${s.fill}`} />
      <span className={`relative z-10 flex items-center gap-3 transition-colors duration-500 ${s.hover}`}>
        {children}
        <ArrowUpRight size={14} aria-hidden />
      </span>
    </>
  );
  return href ? (
    <a href={href} className={cls}>{inner}</a>
  ) : (
    <button type={type} disabled={disabled} className={cls}>{inner}</button>
  );
}
