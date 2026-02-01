'use client'

import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const Navbar = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                        <span className="text-lg font-bold text-primary-foreground">G</span>
                    </div>
                    <span className="text-xl font-semibold text-foreground">GoFinance</span>
                </Link>

                {/* Desktop navigation */}
                <nav className="hidden items-center gap-8 md:flex">
                    <Link
                        href="/"
                        className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                        Home
                    </Link>
                    <Link
                        href="/dashboard"
                        className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                        Dashboard
                    </Link>
                </nav>

                {/* Auth buttons - Desktop */}
                <div className="hidden items-center gap-3 md:flex">
                    <Button variant="ghost" asChild>
                        <Link href="/auth/signin">Sign In</Link>
                    </Button>
                    <Button asChild>
                        <Link href="/auth/signup">Get Started</Link>
                    </Button>
                </div>

                {/* Mobile menu button */}
                <button
                    className="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-accent hover:text-foreground md:hidden"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {mobileMenuOpen ? (
                        <X className="h-6 w-6" />
                    ) : (
                        <Menu className="h-6 w-6" />
                    )}
                </button>
            </div>

            {/* Mobile menu */}
            {mobileMenuOpen && (
                <div className="border-b border-border bg-background md:hidden">
                    <nav className="container mx-auto flex flex-col gap-4 px-4 py-4">
                        <Link
                            href="/"
                            className="text-sm font-medium text-foreground"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Home
                        </Link>
                        <Link
                            href="/chatMobile"
                            className="text-sm font-medium text-foreground"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Dashboard
                        </Link>
                        <hr className="border-border" />
                        <div className="flex flex-col gap-2">
                            <Button variant="outline" asChild className="w-full">
                                <Link href="/auth/signin" onClick={() => setMobileMenuOpen(false)}>
                                    Sign In
                                </Link>
                            </Button>
                            <Button asChild className="w-full">
                                <Link href="/auth/signup" onClick={() => setMobileMenuOpen(false)}>
                                    Get Started
                                </Link>
                            </Button>
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Navbar;