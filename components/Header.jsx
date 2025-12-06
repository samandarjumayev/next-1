import { ShoppingCart, User } from "lucide-react"
import Link from "next/link"

export default function Header(){
    return <div className="max-w-[1100px] mx-auto h-[70px] flex items-center justify-between">
        <Link href={'/'} className="bg-[#0C513F] text-white rounded-full flex items-center gap-1 px-4 py-2 font-semibold">
            <img src="/logo.png" alt="" />
            <p>Chowdeck</p>
        </Link>

        <div className="h-full flex items-center gap-9 font-medium">
            <Link href={'/company'}>Company</Link>
            <Link href={'/faqs'}>FAQs</Link>
            <Link href={'/blog'}>Blog</Link>
            <Link href={'/contact'}>Contact</Link>
        </div>

        <div className="flex h-full items-center gap-3">
            <ShoppingCart />
            <User />
        </div>
    </div>
}