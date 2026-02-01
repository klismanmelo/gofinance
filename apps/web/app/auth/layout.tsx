import { isAuthenticated } from "./auth";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

export default async function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const auth = await isAuthenticated();

    const headersList = await headers();
    const userAgent = headersList.get("user-agent") ?? "";

    const isMobile = /Android|iPhone|iPad|iPod/i.test(userAgent);

    if (auth && isMobile) {
        redirect("/chatMobile");
    }

    if (auth && !isMobile) {
        redirect("/dashboard");
    }

    return <>{children}</>;
}
