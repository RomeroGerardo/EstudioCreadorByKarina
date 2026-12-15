import { Link } from 'react-router-dom'
import { CreditCard, Store, Truck } from 'lucide-react'
import {
    BRAND_NAME,
    BRAND_OWNER,
    BRAND_TAGLINE,
    EXCHANGE_POLICY,
    FREE_SHIPPING_THRESHOLD,
    INSTALLMENTS,
    LOGO,
    PAYMENT_METHODS,
    PICKUP_INFO,
    WHATSAPP_PHONE,
} from '@/lib/constants'
import { formatPriceARS } from '@/lib/utils'

export function Footer() {
    return (
        <footer className="border-t bg-gray-900 text-gray-300">
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1.2fr]">
                    <div className="flex items-start gap-3">
                        <img
                            src={LOGO}
                            alt={`${BRAND_NAME} logo`}
                            className="h-14 w-auto rounded bg-white p-1"
                            loading="lazy"
                        />
                        <div className="flex flex-col leading-tight">
                            <span className="text-lg font-extrabold text-white">
                                {BRAND_NAME}
                            </span>
                            <span className="text-xs text-kary-400">
                                {BRAND_OWNER}
                            </span>
                            <span className="text-[10px] tracking-wide text-gray-500">
                                {BRAND_TAGLINE}
                            </span>
                        </div>
                    </div>

                    <div className="space-y-2 text-sm">
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gray-500">
                            Tienda
                        </p>
                        <Link to="/" className="block hover:text-white">
                            Colección
                        </Link>
                        <Link to="/carrito" className="block hover:text-white">
                            Carrito
                        </Link>
                        <a
                            href={`https://wa.me/${WHATSAPP_PHONE}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block hover:text-white"
                        >
                            WhatsApp
                        </a>
                        <p className="pt-2 text-xs text-gray-500">{EXCHANGE_POLICY}</p>
                    </div>

                    <div className="space-y-3 text-sm">
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gray-500">
                            Comprá con confianza
                        </p>
                        <div className="space-y-2 text-gray-400">
                            <p className="flex items-center gap-2">
                                <Truck size={16} className="text-kary-400" />
                                Envío gratis desde {formatPriceARS(FREE_SHIPPING_THRESHOLD)}
                            </p>
                            <p className="flex items-center gap-2">
                                <CreditCard size={16} className="text-kary-400" />
                                Hasta {INSTALLMENTS} cuotas sin interés
                            </p>
                            <p className="flex items-center gap-2">
                                <Store size={16} className="text-kary-400" />
                                {PICKUP_INFO}
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-2 pt-1">
                            {PAYMENT_METHODS.map((method) => (
                                <span
                                    key={method}
                                    className="rounded-md bg-white/10 px-2 py-1 text-[10px] font-medium text-gray-200"
                                >
                                    {method}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                <p className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-gray-500">
                    {BRAND_NAME} — Demo de presentación. Precios en pesos argentinos.
                </p>
            </div>
        </footer>
    )
}
