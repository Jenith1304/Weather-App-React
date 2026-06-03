import { Link } from 'react-router-dom'
import { useTheme } from '../context/theme-proivder'
import { Moon, Sun } from 'lucide-react'

export const Header = () => {
    const { theme, setTheme } = useTheme()

    console.log(theme)
    return (
        <header className="border-b backdrop-blur py-4 supports[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex items-center justify-between px-4">
                <Link to="/" className="text-xl font-bold">
                    <img src="/logo.jpg" alt="Logo" className="h-8 w-auto" />
                </Link>
                <div onClick={() => setTheme(theme == "dark" ? "light" : "dark")} className={`flex items-center transition-transform cursor-pointer duration-200 ${theme === "dark" ? "rotate-0" : "rotate-180"}`}>
                    {theme === "dark" ? (
                        <Sun className="w-6 h-6 text-yellow-400 rotate-0 transition-all" />
                    ) : (
                        <Moon className="w-6 h-6 text-blue-400 rotate-0 transition-all" />
                    )}
                </div>
            </div>
        </header>
    )
}
