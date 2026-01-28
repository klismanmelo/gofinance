import Link from "next/link";

const Footer = () => {
    return (
        <footer className="border-t border-border bg-secondary/30">
            <div className="container mx-auto px-4 py-12">
                <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
                    {/* Brand */}
                    <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                            <span className="text-lg font-bold text-primary-foreground">G</span>
                        </div>
                        <span className="text-lg font-semibold text-foreground">GoFinance</span>
                    </div>

                    {/* Navigation links */}
                    <nav className="flex flex-wrap items-center justify-center gap-6 text-sm">
                        <Link
                            href="/"
                            className="text-muted-foreground transition-colors hover:text-foreground"
                        >
                            Home
                        </Link>
                        <Link
                            href="/signin"
                            className="text-muted-foreground transition-colors hover:text-foreground"
                        >
                            Sign In
                        </Link>
                        <Link
                            href="/signup"
                            className="text-muted-foreground transition-colors hover:text-foreground"
                        >
                            Sign Up
                        </Link>
                        <Link
                            href="/dashboard"
                            className="text-muted-foreground transition-colors hover:text-foreground"
                        >
                            Dashboard
                        </Link>
                    </nav>

                    {/* Copyright */}
                    <p className="text-sm text-muted-foreground">
                        © {new Date().getFullYear()} GoFinance. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;