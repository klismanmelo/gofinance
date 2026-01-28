import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { ReactNode } from "react";


interface AuthCardProps {
    title: string;
    description: string;
    children: ReactNode;
    footerText: string;
    footerLinkText: string;
    footerLinkHref: string;
}

const AuthCard = ({
    title,
    description,
    children,
    footerText,
    footerLinkText,
    footerLinkHref,
}: AuthCardProps) => {
    return (
        <div className="flex min-h-screen items-center justify-center bg-secondary/30 px-4 py-12">
            {/* Background decorative elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
                <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
            </div>

            <Card className="relative w-full max-w-md border-border/50 shadow-card animate-scale-in">
                <CardHeader className="space-y-1 text-center">
                    {/* Logo */}
                    <Link href="/" className="mx-auto mb-4 flex items-center gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                            <span className="text-xl font-bold text-primary-foreground">G</span>
                        </div>
                    </Link>

                    <CardTitle className="text-2xl font-bold">{title}</CardTitle>
                    <CardDescription className="text-muted-foreground">
                        {description}
                    </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                    {children}

                    {/* Footer */}
                    <div className="pt-4 text-center text-sm text-muted-foreground">
                        {footerText}{" "}
                        <Link
                            href={footerLinkHref}
                            className="font-medium text-primary hover:underline"
                        >
                            {footerLinkText}
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default AuthCard;