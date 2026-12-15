import { Link } from 'react-router-dom'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'
import { formatPriceARS, cn } from '@/lib/utils'
import { cartWhatsAppLink } from '@/lib/whatsapp'
import { FreeShippingBar } from './FreeShippingBar'

export function CartDrawer() {
    const {
        cart,
        isCartOpen,
        setIsCartOpen,
        removeFromCart,
        updateQuantity,
        itemCount,
        total,
    } = useAppStore()

    const count = itemCount()
    const amount = total()

    return (
        <>
            <button
                type="button"
                aria-label="Cerrar carrito"
                className={cn(
                    'fixed inset-0 z-[60] bg-foreground/40 backdrop-blur-sm transition',
                    isCartOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
                )}
                onClick={() => setIsCartOpen(false)}
            />
            <aside
                className={cn(
                    'fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-[#fffaf8] shadow-2xl transition duration-300',
                    isCartOpen ? 'translate-x-0' : 'translate-x-full',
                )}
            >
                <div className="flex items-start justify-between border-b border-kary-100 px-6 py-5">
                    <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-kary-600">Tu pedido</p>
                        <h2 className="font-display text-3xl font-bold">Carrito</h2>
                        <p className="text-sm text-muted">{count === 0 ? 'Todavía vacío' : `${count} prenda${count === 1 ? '' : 's'}`}</p>
                    </div>
                    <button
                        type="button"
                        onClick={() => setIsCartOpen(false)}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-white ring-1 ring-kary-100"
                        aria-label="Cerrar"
                    >
                        <X size={18} />
                    </button>
                </div>

                <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
                    {cart.length === 0 ? (
                        <div className="flex h-full flex-col items-center justify-center text-center">
                            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-kary-50 text-kary-600">
                                <ShoppingBag size={26} />
                            </div>
                            <p className="font-display text-2xl font-bold">Elegí una remera</p>
                            <p className="mt-2 max-w-xs text-sm text-muted">
                                El carrito se abre acá para que no pierdas la colección de vista.
                            </p>
                            <button
                                type="button"
                                onClick={() => setIsCartOpen(false)}
                                className="mt-6 rounded-full bg-kary-600 px-5 py-2.5 text-sm font-semibold text-white"
                            >
                                Seguir mirando
                            </button>
                        </div>
                    ) : (
                        cart.map((item) => (
                            <div key={`${item.id}-${item.size}-${item.color ?? ''}`} className="flex gap-3">
                                <img
                                    src={item.image}
                                    alt=""
                                    className="h-24 w-20 rounded-2xl object-cover"
                                />
                                <div className="min-w-0 flex-1">
                                    <div className="flex items-start justify-between gap-2">
                                        <div>
                                            <p className="font-semibold leading-tight">{item.name}</p>
                                            <p className="text-xs uppercase tracking-widest text-kary-600">
                                                Talle {item.size}
                                                {item.color ? ` · ${item.color}` : ''}
                                            </p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => removeFromCart(item.id, item.size, item.color)}
                                            aria-label={`Quitar ${item.name}`}
                                            className="text-muted hover:text-red-600"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                    <div className="mt-3 flex items-center justify-between">
                                        <div className="flex items-center rounded-full bg-white ring-1 ring-kary-100">
                                            <button
                                                type="button"
                                                className="px-2.5 py-1.5"
                                                aria-label="Bajar cantidad"
                                                onClick={() => updateQuantity(item.id, item.quantity - 1, item.size, item.color)}
                                            >
                                                <Minus size={14} />
                                            </button>
                                            <span className="min-w-6 text-center text-sm font-semibold">{item.quantity}</span>
                                            <button
                                                type="button"
                                                className="px-2.5 py-1.5"
                                                aria-label="Subir cantidad"
                                                onClick={() => updateQuantity(item.id, item.quantity + 1, item.size, item.color)}
                                            >
                                                <Plus size={14} />
                                            </button>
                                        </div>
                                        <p className="text-sm font-semibold">{formatPriceARS(item.price * item.quantity)}</p>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {cart.length > 0 && (
                    <div className="space-y-3 border-t border-kary-100 bg-white px-6 py-5">
                        <FreeShippingBar amount={amount} />
                        <div className="flex items-end justify-between">
                            <span className="text-sm text-muted">Total</span>
                            <span className="font-display text-3xl font-bold">{formatPriceARS(amount)}</span>
                        </div>
                        <Link
                            to="/checkout"
                            onClick={() => setIsCartOpen(false)}
                            className="flex h-12 items-center justify-center rounded-full bg-kary-600 text-sm font-semibold text-white hover:bg-kary-700"
                        >
                            Pagar con Mercado Pago
                        </Link>
                        <a
                            href={cartWhatsAppLink(cart, amount)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-12 items-center justify-center rounded-full border border-[#25D366] text-sm font-semibold text-[#128C7E]"
                        >
                            Armar el pedido por WhatsApp
                        </a>
                        <Link
                            to="/carrito"
                            onClick={() => setIsCartOpen(false)}
                            className="block text-center text-xs font-medium text-muted hover:text-foreground"
                        >
                            Ver el carrito completo
                        </Link>
                    </div>
                )}
            </aside>
        </>
    )
}
