import { isAuthenticated } from "../auth/auth";
import { redirect } from "next/navigation";
import ChatIAMobile from "./chatIAMobile";

export default async function Dashboard() {
    const auth = await isAuthenticated()

    if (!auth) {
        redirect("/auth/signin")
    }


    return (
        <div>
            <ChatIAMobile />

        </div>
    );
}
