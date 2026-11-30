"use client";

import Image from "next/image";
import Link from "next/link";

export default function BrandLogo({
  className = "",
  variant = "nav",
  onClick,
}: {
  className?: string;
  variant?: "nav" | "footer";
  onClick?: () => void;
}) {
  const isNav = variant === "nav";

  return (
    <Link className={`brand ${className}`.trim()} href="/" onClick={onClick}>
      <Image
        className="brand-logo-image"
        src={isNav ? "/brand/yugya-nav.webp" : "/brand/yugya-logo.webp"}
        alt=""
        width={isNav ? 82 : 150}
        height={isNav ? 58 : 120}
        priority={isNav}
      />
      <span className="sr-only">Yugya home</span>
    </Link>
  );
}
