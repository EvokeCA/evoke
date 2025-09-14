"use client";
import Link, { LinkProps } from "next/link";
import { useRouter } from "next/navigation";
import React from "react";

type Props = LinkProps & {
  children: React.ReactNode;
  className?: string;
};

export default function TransitionLink({
  children,
  href,
  className,
  ...props
}: Props) {
  const router = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const bodyTag = document.querySelector("body");
    bodyTag?.classList.add("page-transition");
    setTimeout(() => {
      router.push(href as string);
      bodyTag?.classList.remove("page-transition");
    }, 2000);
  };

  return (
    <Link href={href} {...props} onClick={handleClick} className={className}>
      {children}
    </Link>
  );
}
