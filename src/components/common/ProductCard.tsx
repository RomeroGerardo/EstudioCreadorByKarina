import { Link } from 'react-router-dom'
import { Heart, ShoppingBag } from 'lucide-react'
import { toast } from 'sonner'
import type { Product } from '@/lib/constants'
import { useAppStore } from '@/store/useAppStore'
import { formatPriceARS } from '@/lib/utils'
import { cn } from '@/lib/utils'

export function ProductCard({ product }: { product: Product }) {
    const { addToCart, favorites, toggleFavorite, setIsCartOpen } = useAppStore()
    const saved = favorites.includes(product.id)
    const lowStock = product.stock <= 3

    const handleAdd = () => {
        const defaultColor = product.colors[0]?.name
        const added = addToCart(product, 'M', defaultColor)
        if (!added) {
            toast.error(`No hay más stock de ${product.name}`)
            return
        }
        setIsCartOpen(true)
        toast.success(`${product.name} en el carrito`, {
            description: `Talle M${defaultColor ? ` · Color ${defaultColor}` : ''}. Podés cambiarlo antes de pagar.`,
        })
    }

    return (
        <article className="group">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] bg-kary-50">
                <Link to={`/producto/${product.id}`} className="block h-full">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                        loading="lazy"
                    />
                </Link>

                <button
                    type="button"
                    onClick={(event) => {
                        event.preventDefault()
                        event.stopPropagation()
                        toggleFavorite(product.id)
                        toast(saved ? 'Saliste de favoritos' : 'Guardada en favoritos', {
                            description: product.name,
                        })
                    }}
                    aria-pressed={saved}
                    aria-label={saved ? 'Quitar de favoritos' : 'Guardar en favoritos'}
                    className={cn(
                        'absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full backdrop-blur transition',
                        saved ? 'bg-kary-600 text-white' : 'bg-white/85 text-foreground hover:bg-white',
                    )}
                >
                    <Heart size={18} className={saved ? 'fill-current' : ''} />
                </button>

                {lowStock && (
                    <span className="absolute left-3 top-3 rounded-full bg-foreground px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                        Quedan {product.stock}
                    </span>
                )}

                <div className="absolute inset-x-3 bottom-3 translate-y-0 md:translate-y-3 md:opacity-0 md:transition md:duration-300 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                    <button
                        type="button"
                        onClick={handleAdd}
                        className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-kary-600 text-sm font-semibold text-white shadow-lg transition hover:bg-kary-700"
                    >
                        <ShoppingBag size={16} /> Agregar · talle M
                    </button>
                </div>
            </div>

            <div className="space-y-1 px-1 pt-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-kary-600">
                    {product.category}
                </p>
                <div className="flex items-start justify-between gap-3">
                    <Link to={`/producto/${product.id}`}>
                        <h3 className="font-display text-2xl font-bold leading-tight transition group-hover:text-kary-700">
                            {product.name}
                        </h3>
                    </Link>
                    <p className="shrink-0 pt-1 text-lg font-semibold">{formatPriceARS(product.price)}</p>
                </div>
                <p className="text-sm text-muted">{product.description}</p>
            </div>
        </article>
    )
}
