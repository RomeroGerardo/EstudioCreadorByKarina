import { Factory, ShieldCheck, Truck, MessageCircle } from 'lucide-react'

const POINTS = [
    { icon: Factory, title: 'Directo de fábrica', text: 'Sin intermediarios en el precio' },
    { icon: Truck, title: 'Envío a todo el país', text: 'Coordinamos el despacho con vos' },
    { icon: ShieldCheck, title: 'Mercado Pago', text: 'Pagás con el medio que ya usás' },
    { icon: MessageCircle, title: 'WhatsApp real', text: 'Una persona responde tu duda' },
]

export function TrustBar() {
    return (
        <section className="border-y border-kary-100 bg-white">
            <div className="mx-auto grid max-w-7xl gap-px bg-kary-100 sm:grid-cols-2 lg:grid-cols-4">
                {POINTS.map((point) => (
                    <div key={point.title} className="flex items-start gap-3 bg-white px-6 py-5">
                        <point.icon className="mt-0.5 shrink-0 text-kary-600" size={20} />
                        <div>
                            <p className="text-sm font-semibold">{point.title}</p>
                            <p className="text-sm text-muted">{point.text}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
