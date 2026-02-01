import { Button } from "@/components/ui/button";
import { signOut } from "../dashboard/signout";
import { isAuthenticated } from "../auth/auth";
import { redirect } from "next/navigation";

export default async function Dashboard() {
    const auth = await isAuthenticated()

    if (!auth) {
        redirect("/auth/signin")
    }
    return (
        <div className="p-8 space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">
                    Welcome to your Dashboard
                </h1>
                <form action={signOut}>
                    <Button variant="destructive" size="sm">
                        Sign out
                    </Button>
                </form>

            </div>
            <h1>Aqui e o chat do mobile</h1>
        </div>
    );
}
