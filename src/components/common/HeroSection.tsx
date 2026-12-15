import { ArrowRight, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BRAND_NAME, HERO_PRODUCT_ID, LOGO, PRODUCTS } from '@/lib/constants'
import { whatsappLink } from '@/lib/whatsapp'
import { formatPriceARS } from '@/lib/utils'

export function HeroSection() {
    const featured = PRODUCTS.find((product) => product.id === HERO_PRODUCT_ID) ?? PRODUCTS[0]
    const fromPrice = Math.min(...PRODUCTS.map((product) => product.price))

    return (
        <section className="relative overflow-hidden">
            <div className="hero-glow -top-24 -left-24" />
            <div className="hero-glow top-10 right-0" />

            <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">
                <div className="relative z-10 space-y-7">
                    <img
                        src={LOGO}
                        alt={`${BRAND_NAME} logo`}
                        className="h-24 w-auto sm:h-32 lg:h-40"
                        loading="eager"
                    />
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-kary-600">
                        Colección 2026 · directo de fábrica
                    </p>
                    <h1 className="text-5xl font-bold leading-[0.95] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                        Remeras que se notan
                        <span className="mt-2 block text-gradient">desde el primer uso.</span>
                    </h1>
                    <p className="max-w-md text-lg leading-relaxed text-muted">
                        Cuatro modelos, un precio claro y envío a todo el país. Elegí el corte, el talle y pagá con Mercado Pago.
                    </p>

                    <div className="flex flex-col gap-3 sm:flex-row">
                        <a
                            href="#coleccion"
                            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-kary-600 px-7 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(219,39,119,0.28)] transition hover:bg-kary-700"
                        >
                            Ver la colección <ArrowRight size={18} />
                        </a>
                        <a
                            href={whatsappLink('Hola Estudio Creador, quiero ver la colección de remeras.')}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-kary-600/30 bg-white px-7 text-sm font-semibold text-kary-700 transition hover:bg-kary-50"
                        >
                            <MessageCircle size={18} /> Consultar por WhatsApp
                        </a>
                    </div>

                    <dl className="grid max-w-md grid-cols-3 gap-4 pt-2">
                        <div>
                            <dt className="text-[11px] uppercase tracking-widest text-muted">Desde</dt>
                            <dd className="mt-1 font-display text-xl font-bold">{formatPriceARS(fromPrice)}</dd>
                        </div>
                        <div>
                            <dt className="text-[11px] uppercase tracking-widest text-muted">Modelos</dt>
                            <dd className="mt-1 font-display text-xl font-bold">{PRODUCTS.length}</dd>
                        </div>
                        <div>
                            <dt className="text-[11px] uppercase tracking-widest text-muted">Talles</dt>
                            <dd className="mt-1 font-display text-xl font-bold">S–XL</dd>
                        </div>
                    </dl>
                </div>

                <div className="relative z-10 mx-auto w-full max-w-md lg:max-w-none">
                    <div className="absolute -inset-6 rounded-[2.5rem] bg-kary-100/80 blur-2xl" />
                    <Link to={`/producto/${featured.id}`} className="group relative block">
                        <img
                            src={featured.image}
                            alt={featured.name}
                            className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-[0_30px_60px_rgba(131,24,67,0.18)] transition duration-700 group-hover:scale-[1.02]"
                        />
                        <div className="glass absolute bottom-5 left-5 right-5 flex items-end justify-between rounded-2xl px-5 py-4">
                            <div>
                                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-kary-600">
                                    {featured.category}
                                </p>
                                <p className="font-display text-xl font-bold leading-tight">{featured.name}</p>
                            </div>
                            <p className="font-display text-2xl font-bold">{formatPriceARS(featured.price)}</p>
                        </div>
                    </Link>
                </div>
            </div>
        </section>
    )
}
