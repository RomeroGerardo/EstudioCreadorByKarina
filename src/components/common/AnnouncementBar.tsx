import { Truck, CreditCard, Store } from 'lucide-react'
import { FREE_SHIPPING_THRESHOLD, INSTALLMENTS, PICKUP_INFO } from '@/lib/constants'
import { formatPriceARS } from '@/lib/utils'

export function AnnouncementBar() {
    const messages = [
        {
            icon: Truck,
            text: `Envío gratis desde ${formatPriceARS(FREE_SHIPPING_THRESHOLD)}`,
        },
        {
            icon: CreditCard,
            text: `Hasta ${INSTALLMENTS} cuotas sin interés`,
        },
        {
            icon: Store,
            text: PICKUP_INFO,
        },
    ]

    return (
        <div className="bg-kary-900 text-white">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-1 px-4 py-2 text-[11px] font-medium sm:text-xs">
                {messages.map((message) => (
                    <span key={message.text} className="inline-flex items-center gap-1.5">
                        <message.icon size={14} className="text-kary-100" />
                        {message.text}
                    </span>
                ))}
            </div>
        </div>
    )
}
