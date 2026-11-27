"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ChevronDown,
  Menu,
  X,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/utils/cn";

type MenuItem = {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
};

type NavMenu = {
  label: string;
  items: MenuItem[];
  aside?: { title: string; links: { label: string; href: string }[] };
};

type NavLink = { label: string; href: string };

type NavbarMegaProps = {
  brand?: React.ReactNode;
  menus?: NavMenu[];
  links?: NavLink[];
  signInHref?: string;
  ctaLabel?: string;
  ctaHref?: string;
  className?: string;
};

const defaultBrand = (
  <span className="flex items-center gap-2.5 text-[#1c130c]">
    <span className="font-serif text-[18px] font-semibold tracking-tight text-[#1c130c] border border-[#1c130c]/20 px-1.5 py-0.5 rounded-[2px] bg-[#ffffff]">
      <span className="text-[#9a6a35]">Z</span>L
    </span>
    <span className="flex items-baseline gap-1 text-[20px] font-medium tracking-tight font-serif">
      <span>Zobay</span>
      <span className="text-[11px] font-semibold tracking-widest text-[#9a6a35] font-sans">
        LEGAL
      </span>
    </span>
  </span>
);

// No dropdown options: direct links only
const defaultMenus: NavMenu[] = [];

// Direct navigation links with Home
const defaultLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Platform", href: "/platform" },
  { label: "Solutions", href: "/solutions" },
  { label: "Pricing", href: "/pricing" },
  { label: "Resources", href: "/resources" },
  { label: "Company", href: "/company" },
];

const EASE = [0.23, 1, 0.32, 1] as const;
const GLIDE = { duration: 0.45, ease: [0.65, 0, 0.35, 1] as const };
const OPEN_DELAY = 80;
const CLOSE_DELAY = 160;

const contentVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 6 }),
  center: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.32, delay: 0.06, ease: EASE },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.18, ease: "easeOut" as const },
  },
};

const SIZE_TRANSITION = "width 350ms cubic-bezier(0.23, 1, 0.32, 1), height 350ms cubic-bezier(0.23, 1, 0.32, 1)";

function Measure({
  children,
  onSize,
}: {
  children: React.ReactNode;
  onSize: (size: { width: number; height: number }) => void;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const report = () =>
      onSize({ width: node.offsetWidth, height: node.offsetHeight });
    report();
    const observer = new ResizeObserver(report);
    observer.observe(node);
    return () => observer.disconnect();
  }, [onSize]);
  return (
    <div ref={ref} className="w-max">
      {children}
    </div>
  );
}

const press =
  "cursor-pointer transition-[transform,background-color,color,border-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a6a35]";

function NavbarMega({
  brand = defaultBrand,
  menus = defaultMenus,
  links = defaultLinks,
  signInHref = "/login",
  ctaLabel = "Start free",
  ctaHref = "/login?mode=signup",
  className,
}: NavbarMegaProps) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = React.useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [mobileSection, setMobileSection] = React.useState<number | null>(null);
  const [offset, setOffset] = React.useState(0);
  const [direction, setDirection] = React.useState(0);
  const [size, setSize] = React.useState<{ width: number; height: number } | null>(null);
  const handleSize = React.useCallback(
    (next: { width: number; height: number }) => setSize(next),
    [],
  );
  const navRef = React.useRef<HTMLDivElement>(null);
  const triggerRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const openTimer = React.useRef<number | undefined>(undefined);
  const closeTimer = React.useRef<number | undefined>(undefined);
  const openedByHover = React.useRef(false);
  const panelId = React.useId();

  const clearTimers = () => {
    window.clearTimeout(openTimer.current);
    window.clearTimeout(closeTimer.current);
  };

  const show = (index: number) => {
    clearTimers();
    const trigger = triggerRefs.current[index];
    const nav = navRef.current;
    if (trigger && nav) {
      setOffset(trigger.getBoundingClientRect().left - nav.getBoundingClientRect().left);
    }
    if (open === null) setSize(null);
    setDirection(open === null ? 0 : Math.sign(index - open));
    setOpen(index);
  };

  const hoverTrigger = (event: React.PointerEvent, index: number) => {
    if (event.pointerType !== "mouse") return;
    clearTimers();
    const hover = () => {
      openedByHover.current = true;
      show(index);
    };
    if (open !== null) hover();
    else openTimer.current = window.setTimeout(hover, OPEN_DELAY);
  };

  const pressTrigger = (index: number) => {
    const keepOpen = open === index && openedByHover.current;
    openedByHover.current = false;
    if (keepOpen) clearTimers();
    else if (open === index) setOpen(null);
    else show(index);
  };

  const scheduleClose = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    clearTimers();
    closeTimer.current = window.setTimeout(() => setOpen(null), CLOSE_DELAY);
  };

  React.useEffect(() => {
    if (open === null) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpen(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen((current) => {
        if (current !== null) triggerRefs.current[current]?.focus();
        return null;
      });
      setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(openTimer.current);
      window.clearTimeout(closeTimer.current);
    };
  }, []);

  const panelRef = React.useRef<HTMLDivElement>(null);
  const activeMenu = open === null || !menus[open] ? null : menus[open];

  return (
    <MotionConfig reducedMotion="user">
      <header
        className={cn(
          "sticky top-0 z-50 w-full border-b border-[#1c130c]/10 bg-white/95 font-sans text-[#1c130c] backdrop-blur-md transition-colors",
          className,
        )}
      >
        <div className="mx-auto flex h-20 max-w-[1360px] items-center justify-between gap-6 px-6 sm:px-10">
          <div className="flex items-center gap-10">
            <Link
              href="/"
              className="flex items-center gap-2 text-[15px] font-semibold tracking-tight focus-visible:outline-none"
            >
              {brand}
            </Link>

            <div
              ref={navRef}
              className="relative hidden lg:block"
              onPointerLeave={scheduleClose}
              onBlur={(event) => {
                const next = event.relatedTarget;
                if (next && !event.currentTarget.contains(next)) setOpen(null);
              }}
            >
              <nav aria-label="Main" className="flex items-center gap-1.5">
                {menus.map((menu, index) => {
                  const isOpen = open === index;
                  return (
                    <button
                      key={menu.label}
                      ref={(node) => {
                        triggerRefs.current[index] = node;
                      }}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onPointerEnter={(event) => hoverTrigger(event, index)}
                      onClick={() => pressTrigger(index)}
                      className={cn(
                        "inline-flex h-9 cursor-pointer items-center gap-1.5 px-3.5 text-[14px] font-medium transition-colors duration-150 focus-visible:outline-none rounded-[3px]",
                        isOpen ? "text-[#1c130c] font-semibold" : "text-[#1c130c]/70 hover:text-[#1c130c]",
                      )}
                    >
                      {menu.label}
                      <ChevronDown
                        aria-hidden
                        className={cn(
                          "size-3.5 text-[#1c130c]/60 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]",
                          isOpen && "rotate-180 text-[#1c130c]",
                        )}
                        strokeWidth={2}
                      />
                    </button>
                  );
                })}
                {links.map((link) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname === link.href || (pathname?.startsWith(link.href) ?? false);
                  return (
                    <Link
                      key={link.label}
                      href={link.href}
                      onPointerEnter={scheduleClose}
                      className={cn(
                        "inline-flex h-9 items-center gap-1.5 px-3.5 text-[14px] transition-colors duration-150 rounded-[3px] focus-visible:outline-none",
                        isActive
                          ? "text-[#1c130c] font-semibold"
                          : "text-[#1c130c]/70 hover:text-[#1c130c] font-medium",
                      )}
                    >
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#9a6a35]" />}
                      {link.label}
                    </Link>
                  );
                })}
              </nav>

              <AnimatePresence>
                {activeMenu ? (
                  <motion.div
                    ref={panelRef}
                    id={panelId}
                    onPointerEnter={clearTimers}
                    style={{ transformOrigin: "top left" }}
                    initial={{ opacity: 0, y: -4, scale: 0.98, x: offset }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      x: offset,
                      transition: {
                        opacity: { duration: 0.22, ease: EASE },
                        y: { duration: 0.25, ease: EASE },
                        scale: { duration: 0.25, ease: EASE },
                        x: reduce ? { duration: 0 } : GLIDE,
                      },
                    }}
                    exit={{
                      opacity: 0,
                      y: -4,
                      scale: 0.98,
                      transition: { duration: 0.15, ease: "easeOut" },
                    }}
                    className="absolute top-full left-0 pt-3"
                  >
                    <div
                      style={{
                        width: size ? size.width + 2 : undefined,
                        height: size ? size.height + 2 : undefined,
                        transition: reduce ? undefined : SIZE_TRANSITION,
                      }}
                      className="relative overflow-hidden rounded-lg border border-[#1c130c]/12 bg-white shadow-[0_20px_50px_-20px_rgba(28,19,12,0.18)]"
                    >
                      <AnimatePresence
                        mode="popLayout"
                        initial={false}
                        custom={direction}
                      >
                        <motion.div
                          key={activeMenu.label}
                          data-menu={open ?? undefined}
                          custom={direction}
                          variants={contentVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                        >
                          <Measure onSize={handleSize}>
                            <div className="p-4 text-xs">
                              {activeMenu.label}
                            </div>
                          </Measure>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href={signInHref}
              className={cn(
                "hidden h-9 items-center px-3.5 text-[13px] font-medium text-[#1c130c]/80 hover:text-[#1c130c] sm:inline-flex",
                press,
              )}
            >
              Sign in
            </Link>
            <Link
              href={ctaHref}
              className={cn(
                "hidden h-9 items-center gap-2 rounded-[3px] bg-[#1d140e] px-4 text-[13px] font-medium text-white shadow-sm hover:bg-black sm:inline-flex",
                press,
              )}
            >
              <span>{ctaLabel}</span>
              <span className="text-xs">→</span>
            </Link>
            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((value) => !value)}
              className={cn(
                "inline-flex size-9 items-center justify-center rounded-[3px] border border-[#1c130c]/15 text-[#1c130c] lg:hidden",
                press,
              )}
            >
              {mobileOpen ? (
                <X className="size-4" strokeWidth={1.75} />
              ) : (
                <Menu className="size-4" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {mobileOpen ? (
            <motion.nav
              aria-label="Mobile"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: EASE }}
              className="overflow-hidden border-t border-[#1c130c]/10 bg-white lg:hidden"
            >
              <div className="px-6 py-6 font-sans space-y-1">
                {links.map((link) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname === link.href || (pathname?.startsWith(link.href) ?? false);
                  return (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center justify-between border-b border-[#1c130c]/10 py-3.5 text-[15px]",
                        isActive
                          ? "text-[#1c130c] font-semibold"
                          : "text-[#1c130c]/75 font-medium hover:text-[#1c130c]",
                      )}
                    >
                      <span>{link.label}</span>
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#9a6a35]" />}
                    </Link>
                  );
                })}
                <div className="mt-6 grid grid-cols-2 gap-3 pt-2">
                  <Link
                    href={signInHref}
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex h-10 items-center justify-center rounded-[3px] border border-[#1c130c]/20 text-[14px] font-medium text-[#1c130c]"
                  >
                    Sign in
                  </Link>
                  <Link
                    href={ctaHref}
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex h-10 items-center justify-center rounded-[3px] bg-[#1d140e] text-[14px] font-medium text-white"
                  >
                    {ctaLabel}
                  </Link>
                </div>
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </header>
    </MotionConfig>
  );
}

export function Example() {
  return <NavbarMega />;
}

export { NavbarMega, type NavbarMegaProps, type NavMenu, type MenuItem };
