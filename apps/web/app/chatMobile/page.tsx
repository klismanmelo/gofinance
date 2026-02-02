import { isAuthenticated } from "../auth/auth";
import { redirect } from "next/navigation";
import ChatIAMobile from "./chatIAMobile";
import { Button } from "@/components/ui/button";
import { signOut } from "../dashboard/signout";

export default async function ChatMobile() {
    const auth = await isAuthenticated()

    if (!auth) {
        redirect("/auth/signin")
    }


    return (
        <div >
            <form action={signOut}>
                <Button variant="destructive" size="sm">
                    Sign out
                </Button>
            </form>
            <ChatIAMobile />
        </div>
    );
}
