import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

type Props = {
  to?: string;
  params?: Record<string, string>;
  hash?: string;
  search?: Record<string, string>;
  href?: string;
  disabled?: boolean;
  children: ReactNode;
  className?: string;
};

export function CTAButton({ to, params, hash, search, href, disabled, children, className = "" }: Props) {
  const cls = "btn-coral btn-coral-hover " + className;
  if (to) return <Link to={to} params={params} hash={hash} search={search} className={cls}>{children} <span aria-hidden>→</span></Link>;
  if (href) return <a href={href} className={cls}>{children} <span aria-hidden>→</span></a>;
  return (
    <button className={cls + " disabled:opacity-60"} type="submit" disabled={disabled}>
      {children} <span aria-hidden>→</span>
    </button>
  );
}