import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

type Props = {
  to?: string;
  href?: string;
  children: ReactNode;
  className?: string;
};

export function CTAButton({ to, href, children, className = "" }: Props) {
  const cls = "btn-coral btn-coral-hover " + className;
  if (to) return <Link to={to} className={cls}>{children} <span aria-hidden>→</span></Link>;
  if (href) return <a href={href} className={cls}>{children} <span aria-hidden>→</span></a>;
  return <button className={cls} type="button">{children} <span aria-hidden>→</span></button>;
}