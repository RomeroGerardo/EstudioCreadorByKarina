import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, MessageCircle, ShieldCheck, ShoppingBag, Truck } from 'lucide-react'
import { toast } from 'sonner'
import {
    INSTALLMENTS,
    MODEL_IMAGES,
    MODEL_TYPES,
    PRODUCTS,
    SIZES,
    type ColorVariant,
    type ModelType,
    type Size,
} from '@/lib/constants'
import { useAppStore } from '@/store/useAppStore'
import { formatPriceARS, cn } from '@/lib/utils'
import { productWhatsAppLink } from '@/lib/whatsapp'

export default function ProductDetailPage() {
    const { id } = useParams<{ id: string }>()
    const navigate = useNavigate()
    const { addToCart, setIsCartOpen } = useAppStore()
    const [size, setSize] = useState<Size>('M')
    const [model, setModel] = useState<ModelType>('Femenino')

    const product = PRODUCTS.find((item) => item.id === id)
    const [color, setColor] = useState<ColorVariant | null>(product?.colors[0] ?? null)

    useEffect(() => {
        setColor(product?.colors[0] ?? null)
        setSize('M')
    }, [product?.id])

    if (!product) {
        return (
            <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 text-center">
                <h1 className="font-display text-4xl font-bold">No encontramos esa remera</h1>
                <Link to="/" className="mt-4 text-sm font-semibold text-kary-600">
                    Volver a la colección
                </Link>
            </div>
        )
    }

    const related = PRODUCTS.filter((item) => item.id !== product.id).slice(0, 3)

    const add = (goCheckout: boolean) => {
        const added = addToCart(product, size, color?.name)
        if (!added) {
            toast.error('No hay más stock de este talle en el carrito')
            return
        }
        if (goCheckout) {
            navigate('/checkout')
            return
        }
        setIsCartOpen(true)
        toast.success(`${product.name} · talle ${size}`, {
            description: color ? `Color ${color.name}` : undefined,
        })
    }

    return (
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
            <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted hover:text-kary-700">
                <ArrowLeft size={16} /> Colección
            </Link>

            <div className="mt-6 grid items-start gap-10 lg:grid-cols-2">
                <div className="relative">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="aspect-[4/5] w-full rounded-[2rem] object-cover"
                    />
                    {product.stock <= 3 && (
                        <span className="absolute left-4 top-4 rounded-full bg-foreground px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                            Quedan {product.stock}
                        </span>
                    )}
                </div>

                <div className="lg:pt-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-kary-600">{product.category}</p>
                    <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">{product.name}</h1>
                    <p className="mt-4 font-display text-4xl font-bold text-kary-700">{formatPriceARS(product.price)}</p>
                    <p className="mt-1 text-sm text-muted">
                        Hasta {INSTALLMENTS} cuotas sin interés de {formatPriceARS(Math.round(product.price / INSTALLMENTS))}
                    </p>
                    <p className="mt-4 max-w-md text-base leading-relaxed text-muted">{product.detail}</p>

                    {/* Color */}
                    <div className="mt-8">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                            Color{color ? ` · ${color.name}` : ''}
                        </p>
                        <div className="mt-3 flex gap-3">
                            {product.colors.map((option) => (
                                <button
                                    key={option.name}
                                    type="button"
                                    onClick={() => setColor(option)}
                                    aria-label={`Color ${option.name}`}
                                    className={cn(
                                        'flex h-10 w-10 items-center justify-center rounded-full ring-2 ring-offset-2 transition',
                                        color?.name === option.name
                                            ? 'ring-foreground'
                                            : 'ring-transparent hover:ring-kary-200',
                                    )}
                                >
                                    <span
                                        className="h-8 w-8 rounded-full border border-black/10"
                                        style={{ backgroundColor: option.hex }}
                                    />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Talle */}
                    <div className="mt-6">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Talle</p>
                        <div className="mt-3 flex gap-2">
                            {SIZES.map((option) => (
                                <button
                                    key={option}
                                    type="button"
                                    onClick={() => setSize(option)}
                                    className={cn(
                                        'h-11 w-12 rounded-full text-sm font-semibold transition',
                                        option === size
                                            ? 'bg-foreground text-white'
                                            : 'bg-white text-foreground ring-1 ring-kary-100 hover:ring-kary-600',
                                    )}
                                >
                                    {option}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="mt-8 space-y-3">
                        <button
                            type="button"
                            onClick={() => add(false)}
                            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-kary-600 text-sm font-semibold text-white hover:bg-kary-700"
                        >
                            <ShoppingBag size={18} /> Agregar talle {size}
                        </button>
                        <button
                            type="button"
                            onClick={() => add(true)}
                            className="flex h-12 w-full items-center justify-center rounded-full border border-kary-600 text-sm font-semibold text-kary-700 hover:bg-kary-50"
                        >
                            Comprar ahora
                        </button>
                        <a
                            href={productWhatsAppLink(product, size, color?.name)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-semibold text-[#128C7E]"
                        >
                            <MessageCircle size={18} /> Consultar este modelo
                        </a>
                    </div>

                    <div className="mt-8 grid grid-cols-2 gap-3">
                        <div className="rounded-2xl bg-white p-4 ring-1 ring-kary-100">
                            <ShieldCheck size={18} className="text-kary-600" />
                            <p className="mt-2 text-sm font-semibold">Pago con Mercado Pago</p>
                        </div>
                        <div className="rounded-2xl bg-white p-4 ring-1 ring-kary-100">
                            <Truck size={18} className="text-kary-600" />
                            <p className="mt-2 text-sm font-semibold">Envío a todo el país</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Vista en modelo */}
            <section className="mt-16">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-kary-600">Así queda puesta</p>
                        <h2 className="mt-1 font-display text-3xl font-bold">Elegí el modelo</h2>
                    </div>
                    <div className="flex gap-2">
                        {MODEL_TYPES.map((option) => (
                            <button
                                key={option}
                                type="button"
                                onClick={() => setModel(option)}
                                className={cn(
                                    'rounded-full px-4 py-2 text-sm font-medium transition',
                                    model === option
                                        ? 'bg-foreground text-white'
                                        : 'bg-white text-muted ring-1 ring-kary-100 hover:text-foreground',
                                )}
                            >
                                {option}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-[1.2fr_0.8fr]">
                    <div className="relative overflow-hidden rounded-[2rem] bg-kary-50">
                        <img
                            src={MODEL_IMAGES[model]}
                            alt={`${product.name} en modelo ${model}`}
                            className="aspect-[4/5] w-full object-cover"
                            onError={(event) => {
                                event.currentTarget.src = product.image
                            }}
                        />
                        <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-muted">
                            Modelo {model.toLowerCase()} · imagen de referencia
                        </span>
                    </div>
                    <div className="flex flex-col justify-center rounded-[2rem] bg-white p-6 ring-1 ring-kary-100">
                        <p className="text-xs uppercase tracking-[0.2em] text-kary-600">{product.category}</p>
                        <h3 className="mt-1 font-display text-2xl font-bold">{product.name}</h3>
                        <p className="mt-2 text-sm text-muted">{product.description}</p>
                        <div className="mt-4 flex items-center gap-2 text-sm text-muted">
                            <span
                                className="h-4 w-4 rounded-full border border-black/10"
                                style={{ backgroundColor: color?.hex }}
                            />
                            Color {color?.name}
                        </div>
                        <div className="mt-1 text-sm text-muted">Talle {size}</div>
                        <p className="mt-4 font-display text-2xl font-bold text-kary-700">
                            {formatPriceARS(product.price)}
                        </p>
                    </div>
                </div>
            </section>

            {related.length > 0 && (
                <div className="mt-16">
                    <h2 className="font-display text-3xl font-bold">También te puede quedar</h2>
                    <div className="mt-6 grid gap-4 sm:grid-cols-3">
                        {related.map((item) => (
                            <Link key={item.id} to={`/producto/${item.id}`} className="group">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="aspect-[4/5] w-full rounded-[1.4rem] object-cover transition duration-500 group-hover:scale-[1.02]"
                                />
                                <p className="mt-3 font-semibold">{item.name}</p>
                                <p className="text-sm text-muted">{formatPriceARS(item.price)}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}
