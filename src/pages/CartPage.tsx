import { Link, useNavigate } from 'react-router-dom'
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'
import { formatPriceARS } from '@/lib/utils'
import { cartWhatsAppLink } from '@/lib/whatsapp'
import { FreeShippingBar } from '@/components/common/FreeShippingBar'

export default function CartPage() {
    const navigate = useNavigate()
    const { cart, removeFromCart, updateQuantity, clearCart, itemCount, total } = useAppStore()
    const amount = total()

    if (cart.length === 0) {
        return (
            <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-kary-50 text-kary-600">
                    <ShoppingBag size={28} />
                </div>
                <h1 className="font-display text-4xl font-bold">El carrito está vacío</h1>
                <p className="mt-2 text-muted">Elegí una remera y el talle. El total aparece antes de pagar.</p>
                <Link
                    to="/#coleccion"
                    className="mt-6 inline-flex h-12 items-center rounded-full bg-kary-600 px-6 text-sm font-semibold text-white"
                >
                    Ver la colección
                </Link>
            </div>
        )
    }

    return (
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-kary-600">Tu pedido</p>
            <h1 className="mt-2 font-display text-4xl font-bold">Carrito · {itemCount()}</h1>

            <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
                <div className="space-y-4">
                    {cart.map((item) => (
                        <div key={`${item.id}-${item.size}-${item.color ?? ''}`} className="flex gap-4 rounded-[1.4rem] bg-white p-4 ring-1 ring-kary-100">
                            <img src={item.image} alt="" className="h-28 w-24 rounded-2xl object-cover" />
                            <div className="min-w-0 flex-1">
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <h2 className="font-semibold">{item.name}</h2>
                                        <p className="text-xs uppercase tracking-widest text-kary-600">
                                            Talle {item.size}
                                            {item.color ? ` · ${item.color}` : ''}
                                        </p>
                                        <p className="mt-1 text-sm text-muted">{formatPriceARS(item.price)} c/u</p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => removeFromCart(item.id, item.size, item.color)}
                                        aria-label={`Quitar ${item.name}`}
                                        className="text-muted hover:text-red-600"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                                <div className="mt-4 flex items-center justify-between">
                                    <div className="flex items-center rounded-full ring-1 ring-kary-100">
                                        <button type="button" className="px-3 py-2" aria-label="Bajar cantidad" onClick={() => updateQuantity(item.id, item.quantity - 1, item.size, item.color)}>
                                            <Minus size={14} />
                                        </button>
                                        <span className="min-w-6 text-center text-sm font-semibold">{item.quantity}</span>
                                        <button type="button" className="px-3 py-2" aria-label="Subir cantidad" onClick={() => updateQuantity(item.id, item.quantity + 1, item.size, item.color)}>
                                            <Plus size={14} />
                                        </button>
                                    </div>
                                    <p className="font-semibold">{formatPriceARS(item.price * item.quantity)}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                    <button type="button" onClick={clearCart} className="text-sm text-muted hover:text-foreground">
                        Vaciar carrito
                    </button>
                </div>

                <aside className="h-fit rounded-[1.4rem] bg-white p-6 ring-1 ring-kary-100">
                    <div className="mb-4">
                        <FreeShippingBar amount={amount} />
                    </div>
                    <div className="flex items-end justify-between">
                        <span className="text-sm text-muted">Total</span>
                        <span className="font-display text-4xl font-bold">{formatPriceARS(amount)}</span>
                    </div>
                    <p className="mt-2 text-xs text-muted">El envío se coordina al confirmar. Precios en pesos.</p>
                    <button
                        type="button"
                        onClick={() => navigate('/checkout')}
                        className="mt-6 flex h-12 w-full items-center justify-center rounded-full bg-kary-600 text-sm font-semibold text-white hover:bg-kary-700"
                    >
                        Ir al pago
                    </button>
                    <a
                        href={cartWhatsAppLink(cart, amount)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 flex h-12 w-full items-center justify-center rounded-full border border-[#25D366] text-sm font-semibold text-[#128C7E]"
                    >
                        Pedir por WhatsApp
                    </a>
                </aside>
            </div>
        </div>
    )
}
