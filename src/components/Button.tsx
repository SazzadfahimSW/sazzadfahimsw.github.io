import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-[14.5px] font-medium transition-[background-color,border-color,color,transform] duration-150 hover:-translate-y-px active:translate-y-0 motion-reduce:transform-none [&_svg]:size-4 [&_svg]:shrink-0";

const variants: Record<Variant, string> = {
  primary: "bg-accent px-4 py-2.5 text-white shadow-sm hover:bg-accent-hover",
  secondary:
    "border border-line-strong bg-surface px-4 py-2.5 text-fg hover:border-fg-3 hover:bg-bg-alt",
  ghost: "px-2 py-1.5 text-accent-fg hover:text-accent-hover",
};

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  external?: boolean;
  children: ReactNode;
};

export function ButtonLink({
  variant = "secondary",
  external = false,
  className = "",
  children,
  ...rest
}: ButtonLinkProps) {
  const externalProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...externalProps} {...rest}>
      {children}
    </a>
  );
}
