import { Check, Truck } from 'lucide-react'
import { FREE_SHIPPING_THRESHOLD } from '@/lib/constants'
import { formatPriceARS } from '@/lib/utils'

export function FreeShippingBar({ amount }: { amount: number }) {
    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - amount)
    const progress = Math.min(100, (amount / FREE_SHIPPING_THRESHOLD) * 100)
    const reached = remaining === 0

    return (
        <div className="space-y-1.5">
            <p className="flex items-center gap-1.5 text-xs font-medium text-muted">
                {reached ? (
                    <Check size={14} className="text-green-600" />
                ) : (
                    <Truck size={14} className="text-kary-600" />
                )}
                {reached
                    ? '¡Tenés envío gratis!'
                    : `Te faltan ${formatPriceARS(remaining)} para envío gratis`}
            </p>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-kary-100">
                <div
                    className={`h-full rounded-full transition-all duration-500 ${
                        reached ? 'bg-green-500' : 'bg-kary-600'
                    }`}
                    style={{ width: `${progress}%` }}
                />
            </div>
        </div>
    )
}
