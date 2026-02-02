"use client"

import {
    Sheet,
    SheetContent,
    SheetTrigger,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet"

import { Button } from "@/components/ui/button"
import ChatIAMobile from "@/app/chatMobile/chatIAMobile"

export function ChatSidebar() {
    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button size="sm" variant="outline">
                    Conversa com Chat
                </Button>
            </SheetTrigger>

            <SheetContent side="right" className="w-105 p-0">
                <SheetHeader className="border-b px-4 py-3">
                    <SheetTitle>Chat</SheetTitle>
                </SheetHeader>

                <ChatIAMobile />
            </SheetContent>
        </Sheet>
    )
}
