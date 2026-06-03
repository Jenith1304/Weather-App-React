import type { PropsWithChildren } from "react"
import { Header } from "./Header"

export const Layout = ({ children }: PropsWithChildren) => {
    return (
        <div className="bg-gradient-to-br from-background muted">
            <Header/>
            <main className="container mx-auto min-h-screen px-4 py-8">
                {children}
            </main>
            <footer className="border-t backdrop-blur py-12 supports[backdrop-filter]:bg-background/60">
                <div className="container mx-auto text-center px-4 text-gray-400">
                    <p>Made with ❤️ from Jenith Panchal</p>
                </div>
            </footer>
        </div>

    )
}