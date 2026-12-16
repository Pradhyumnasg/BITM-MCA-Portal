"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, type ComponentProps, type ReactNode } from "react";

type LinkProps = Omit<ComponentProps<typeof NextLink>, "href"> & { to: string };
export function Link({ to, ...props }: LinkProps) {
  return <NextLink href={to} {...props} />;
}
export function NavLink({ to, className, ...props }: Omit<LinkProps, "className"> & {
  className?: string | ((state: { isActive: boolean }) => string);
}) {
  const isActive = usePathname() === to;
  return <NextLink href={to} aria-current={isActive ? "page" : undefined}
    className={typeof className === "function" ? className({ isActive }) : className} {...props} />;
}
export function useLocation() { return { pathname: usePathname() }; }
const OutletContext = createContext<ReactNode>(null);
export function OutletProvider({ children, content }: { children: ReactNode; content: ReactNode }) {
  return <OutletContext.Provider value={content}>{children}</OutletContext.Provider>;
}
export function Outlet() { return useContext(OutletContext); }
