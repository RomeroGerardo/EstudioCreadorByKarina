import { WHATSAPP_PHONE, type Product, type Size } from './constants'
import { formatPriceARS } from './utils'

export interface OrderLine {
    name: string
    quantity: number
    size: Size | string
    color?: string
    price: number
}

export function whatsappLink(message: string) {
    return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`
}

export function productWhatsAppLink(product: Product, size: Size, color?: string) {
    const colorText = color ? `, color ${color}` : ''
    return whatsappLink(
        `Hola Estudio Creador, quiero la ${product.name} en talle ${size}${colorText} (${formatPriceARS(product.price)}). ¿Me confirmás stock y envío?`,
    )
}

export function cartWhatsAppLink(items: OrderLine[], total: number) {
    const lines = items
        .map((item) => {
            const colorText = item.color ? `, color ${item.color}` : ''
            return `• ${item.name} — talle ${item.size}${colorText} x${item.quantity} (${formatPriceARS(item.price * item.quantity)})`
        })
        .join('\n')

    return whatsappLink(
        `Hola Estudio Creador, quiero este pedido:\n${lines}\nTotal: ${formatPriceARS(total)}`,
    )
}
