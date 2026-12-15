import { MessageCircle } from 'lucide-react'
import { HeroSection } from '@/components/common/HeroSection'
import { TrustBar } from '@/components/common/TrustBar'
import { ProductGrid } from '@/components/common/ProductGrid'
import { ValueSection } from '@/components/common/ValueSection'
import { whatsappLink } from '@/lib/whatsapp'

export default function HomePage() {
    return (
        <div>
            <HeroSection />
            <TrustBar />
            <ProductGrid />
            <ValueSection />
            <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
                <div className="overflow-hidden rounded-[2rem] bg-kary-900 px-6 py-12 text-white sm:px-12">
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-kary-100">Si todavía dudás del talle</p>
                    <h2 className="mt-3 max-w-xl font-display text-4xl font-bold leading-tight sm:text-5xl">
                        Escribinos y lo resolvemos en un mensaje.
                    </h2>
                    <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/75">
                        Contanos tu talle habitual y el modelo. Te confirmamos stock y armamos el pedido por WhatsApp o por Mercado Pago.
                    </p>
                    <a
                        href={whatsappLink('Hola Estudio Creador, tengo una duda de talle antes de comprar.')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-kary-900"
                    >
                        <MessageCircle size={18} /> Preguntar el talle
                    </a>
                </div>
            </section>
        </div>
    )
}
