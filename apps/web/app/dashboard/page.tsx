import { isAuthenticated } from "../auth/auth";
import { redirect } from "next/navigation";
import { signOut } from "./signout";
import { Button } from "@/components/ui/button";
import { CreateCategoryModal } from "@/components/dashboard/modalCreateCategory";
import { CreateTransactionModal } from "@/components/dashboard/modalCreateTransaction";
import { TransactionsList } from "@/components/dashboard/listAllTransactions";
import { ChatSidebar } from "@/components/dashboard/chatSidebat";

export default async function Dashboard() {
    const auth = await isAuthenticated();

    if (!auth) {
        redirect("/auth/signin");
    }

    return (
        <div className="p-8 space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">
                    Welcome to your Dashboard
                </h1>

                {/* Sign out */}
                <form action={signOut}>
                    <Button variant="destructive" size="sm">
                        Sign out
                    </Button>
                </form>

            </div>
            <div className="flex items-center justify-between">
                <ChatSidebar />
                <CreateCategoryModal />
                <CreateTransactionModal />
            </div>

            <p className="text-muted-foreground">
                Here you can manage your finances and view your recent activities.
            </p>

            <TransactionsList />
        </div>
    );
}
