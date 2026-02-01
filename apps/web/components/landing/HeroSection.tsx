import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, Shield, Zap } from "lucide-react";
import Link from "next/link";

const HeroSection = () => {
    return (
        <section className="relative overflow-hidden gradient-hero">
            {/* Background decorative elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
                <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
            </div>

            <div className="container relative mx-auto px-4 py-20 sm:py-28 lg:py-36">
                <div className="mx-auto max-w-4xl text-center">
                    {/* Badge */}
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-accent-foreground animate-fade-in">
                        <Zap className="h-4 w-4" />
                        <span>Smart financial management made simple</span>
                    </div>

                    {/* Main headline */}
                    <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl animate-fade-in" style={{ animationDelay: "0.1s" }}>
                        Take Control of Your{" "}
                        <span className="text-primary">Financial Future</span>
                    </h1>

                    {/* Subtitle */}
                    <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground sm:text-xl animate-fade-in" style={{ animationDelay: "0.2s" }}>
                        GoFinance helps you track expenses, manage budgets, and achieve your
                        financial goals with powerful insights and intuitive tools.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col items-center justify-center gap-4 sm:flex-row animate-fade-in" style={{ animationDelay: "0.3s" }}>
                        <Button className="xl" asChild>
                            <Link href="/auth/signup">
                                Get Started Free
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                        <Button variant="outline" className="xl" asChild>
                            <Link href="/auth/signin">
                                Sign In
                            </Link>
                        </Button>
                    </div>

                    {/* Trust indicators */}
                    <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3 animate-fade-in" style={{ animationDelay: "0.4s" }}>
                        <div className="flex items-center justify-center gap-3 text-muted-foreground">
                            <Shield className="h-5 w-5 text-primary" />
                            <span className="text-sm font-medium">Bank-level security</span>
                        </div>
                        <div className="flex items-center justify-center gap-3 text-muted-foreground">
                            <TrendingUp className="h-5 w-5 text-primary" />
                            <span className="text-sm font-medium">Real-time insights</span>
                        </div>
                        <div className="flex items-center justify-center gap-3 text-muted-foreground">
                            <Zap className="h-5 w-5 text-primary" />
                            <span className="text-sm font-medium">Instant sync</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;