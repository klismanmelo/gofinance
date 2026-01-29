import { isAuthenticated } from "./auth";
import { redirect } from 'next/navigation'

export default async function AuthLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    if (await isAuthenticated()) {
        redirect('/dashboard');
    }
    return (
        <div>{children}</div>
    );
}
