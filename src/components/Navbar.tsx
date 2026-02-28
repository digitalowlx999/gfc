"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldCheck, Info, MessageSquare, Lock, Sun, Moon } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useEffect, useState } from "react";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

const NAV_LINKS = [
    { name: "Verify", href: "/", icon: ShieldCheck },
    { name: "About", href: "/about", icon: Info },
    { name: "FAQ", href: "/faq", icon: MessageSquare },
    { name: "Support", href: "https://t.me/GFC_Support_Official", icon: Lock, external: true },
];

export default function Navbar() {
    const pathname = usePathname();
    const [isDark, setIsDark] = useState(false);

    // Initialize theme from localStorage or system preference
    useEffect(() => {
        const savedTheme = localStorage.getItem("theme");
        const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

        if (savedTheme === "dark" || (!savedTheme && systemPrefersDark)) {
            setIsDark(true);
            document.documentElement.classList.add("dark");
            document.documentElement.classList.remove("light");
        } else {
            setIsDark(false);
            document.documentElement.classList.add("light");
            document.documentElement.classList.remove("dark");
        }
    }, []);

    const toggleTheme = () => {
        if (isDark) {
            document.documentElement.classList.remove("dark");
            document.documentElement.classList.add("light");
            localStorage.setItem("theme", "light");
            setIsDark(false);
        } else {
            document.documentElement.classList.remove("light");
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
            setIsDark(true);
        }
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3 glass-card rounded-2xl">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-8 h-8 bg-foreground text-background rounded-lg flex items-center justify-center font-bold text-lg group-hover:scale-110 transition-transform">
                        G
                    </div>
                    <span className="font-bold text-xl tracking-tight hidden md:block">
                        GFC<span className="text-muted">Checker</span>
                    </span>
                </Link>

                <div className="flex items-center gap-1 md:gap-4">
                    <div className="hidden md:flex items-center gap-1">
                        {NAV_LINKS.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    target={link.external ? "_blank" : undefined}
                                    className={cn(
                                        "flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300",
                                        isActive
                                            ? "bg-foreground/10 text-foreground"
                                            : "text-muted hover:text-foreground hover:bg-foreground/5"
                                    )}
                                >
                                    <link.icon className="w-4 h-4" />
                                    <span>{link.name}</span>
                                </Link>
                            );
                        })}
                    </div>

                    <div className="w-[1px] h-6 bg-foreground/10 mx-2 hidden md:block" />

                    <button
                        onClick={toggleTheme}
                        className="w-10 h-10 flex items-center justify-center rounded-xl bg-foreground/5 text-foreground hover:bg-foreground/10 transition-all active:scale-95"
                        aria-label="Toggle Theme"
                    >
                        {isDark ? (
                            <Sun className="w-5 h-5 text-yellow-500" />
                        ) : (
                            <Moon className="w-5 h-5 text-blue-500" />
                        )}
                    </button>
                </div>
            </div>
        </nav>
    );
}
