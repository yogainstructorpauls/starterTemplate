import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import LogoutButton from "../component/logout"

export default async function Page() {
    const session = await auth.api.getSession({
        headers: await headers(),
    })
    if(!session) {
        redirect("/login")
    }

    return (
        <main>
            <h1>Hello, {session.user.name}</h1>
            <p>Email: {session.user.email}</p>
            <p>ID: {session.user.id}</p>
            <LogoutButton />
        </main>
    )
}