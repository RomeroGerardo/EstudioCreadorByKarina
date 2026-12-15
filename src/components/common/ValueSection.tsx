import { Heart, Shirt, Sparkles } from 'lucide-react'

const REASONS = [
    {
        icon: Shirt,
        title: 'Calce pensado',
        text: 'Básica, estampada, oversize o cuello en V. Cada modelo tiene un uso claro, no es la misma remera con otro nombre.',
    },
    {
        icon: Sparkles,
        title: 'Se ve bien puesta',
        text: 'Tela suave y estampa cuidada. La idea es que la uses seguido, no que quede guardada después del primer lavado.',
    },
    {
        icon: Heart,
        title: 'Elegís sin adivinar',
        text: 'Precio a la vista, stock real y talles de S a XL. Si dudás, el pedido también se arma por WhatsApp.',
    },
]

export function ValueSection() {
    return (
        <section className="relative overflow-hidden py-20">
            <div className="hero-glow -left-20 top-10" />
            <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
                <div className="relative">
                    <img
                        src="/images/remera-3.jpg"
                        alt="Remera Oversize"
                        className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-[0_24px_50px_rgba(131,24,67,0.14)]"
                    />
                    <div className="glass absolute left-4 top-6 rounded-2xl px-4 py-3">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-kary-600">Oversize</p>
                        <p className="font-display text-lg font-bold">Caída holgada</p>
                    </div>
                    <div className="glass absolute bottom-6 right-4 rounded-2xl px-4 py-3">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-kary-600">Talles</p>
                        <p className="font-display text-lg font-bold">S · M · L · XL</p>
                    </div>
                </div>

                <div className="space-y-8">
                    <div className="space-y-3">
                        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-kary-600">Por qué Estudio Creador</p>
                        <h2 className="text-4xl font-bold leading-tight sm:text-5xl">
                            Menos ruido.
                            <span className="block text-gradient">Más ganas de llevarla.</span>
                        </h2>
                    </div>
                    <div className="space-y-6">
                        {REASONS.map((reason) => (
                            <div key={reason.title} className="flex gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-kary-100 bg-white text-kary-600">
                                    <reason.icon size={20} />
                                </div>
                                <div>
                                    <h3 className="font-sans text-lg font-semibold">{reason.title}</h3>
                                    <p className="mt-1 max-w-md text-sm leading-relaxed text-muted">{reason.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
