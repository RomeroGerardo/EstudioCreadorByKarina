import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ShoppingCart, Menu, Phone } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'
import { BRAND_NAME, BRAND_OWNER, LOGO, WHATSAPP_PHONE } from '@/lib/constants'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const { itemCount } = useAppStore()
    const navigate = useNavigate()
    const location = useLocation()

    const isActive = (path: string) => location.pathname === path

    return (
        <nav className="border-b bg-white/95 backdrop-blur-md">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-20 items-center justify-between">
                    <Link to="/" className="flex items-center gap-3 shrink-0">
                        <img
                            src={LOGO}
                            alt={`${BRAND_NAME} logo`}
                            className="h-14 w-auto sm:h-16 rounded"
                            loading="eager"
                        />
                        <div className="flex flex-col leading-tight">
                            <span className="font-extrabold text-lg sm:text-xl tracking-tight text-gray-900">
                                {BRAND_NAME}
                            </span>
                            <span className="text-[10px] sm:text-xs text-kary-600 font-medium tracking-wide">
                                {BRAND_OWNER}
                            </span>
                        </div>
                    </Link>

                    <div className="hidden md:flex items-center gap-6 text-sm font-medium">
                        <Link
                            to="/"
                            className={cn(
                                isActive('/')
                                    ? 'text-kary-600 font-semibold'
                                    : 'text-gray-600 hover:text-kary-600',
                            )}
                        >
                            Inicio
                        </Link>
                        <Link
                            to="/carrito"
                            className="relative flex items-center gap-2 text-base font-semibold text-gray-700 hover:text-kary-600"
                            onClick={() => navigate('/carrito')}
                        >
                            <ShoppingCart size={21} />
                            {itemCount() > 0 && (
                                <span className="absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-kary-600 px-1 text-[11px] font-bold text-white">
                                    {itemCount()}
                                </span>
                            )}
                            Carrito
                        </Link>
                    </div>

                    <div className="flex items-center gap-3">
                        <Button
                            variant="ghost"
                            size="md"
                            onClick={() => navigate('/carrito')}
                            className="hidden sm:flex text-base font-semibold"
                        >
                            <ShoppingCart size={18} className="mr-2" /> Carrito
                        </Button>
                        <a
                            href={`https://wa.me/${WHATSAPP_PHONE}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hidden h-9 items-center gap-2 rounded-full bg-kary-600 px-4 text-sm font-semibold text-white transition hover:bg-kary-700 sm:inline-flex"
                        >
                            <Phone size={16} />
                            WhatsApp
                        </a>
                        <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setIsOpen(true)}>
                            <Menu size={20} />
                        </Button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden border-t border-gray-200 bg-white">
                    <div className="px-4 py-4 space-y-4">
                        <Link
                            to="/"
                            onClick={() => setIsOpen(false)}
                            className="block text-gray-600 hover:text-kary-600"
                        >
                            Inicio
                        </Link>
                        <button
                            onClick={() => {
                                setIsOpen(false)
                                navigate('/carrito')
                            }}
                            className="block w-full text-left text-gray-600 hover:text-kary-600"
                        >
                            Carrito ({itemCount()})
                        </button>
                        <button
                            onClick={() => {
                                setIsOpen(false)
                            }}
                            className="block w-full text-left bg-kary-600 text-white px-4 py-2 rounded-lg text-center hover:bg-kary-700"
                        >
                            Contactar por WhatsApp
                        </button>
                    </div>
                </div>
            )}
        </nav>
    )
}
