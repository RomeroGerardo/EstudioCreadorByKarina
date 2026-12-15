import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PRODUCTS } from '@/lib/constants'
import { useAppStore } from '@/store/useAppStore'
import { ProductCard } from './ProductCard'

export function ProductGrid() {
    const favorites = useAppStore((state) => state.favorites)
    const [params, setParams] = useSearchParams()
    const [category, setCategory] = useState('Todas')
    const [query, setQuery] = useState('')
    const onlySaved = params.get('guardadas') === '1'

    const setOnlySaved = (value: boolean) => {
        const next = new URLSearchParams(params)
        if (value) next.set('guardadas', '1')
        else next.delete('guardadas')
        setParams(next, { replace: true })
    }

    // Categoría y "Favoritas" son filtros excluyentes entre sí
    const selectCategory = (item: string) => {
        setCategory(item)
        setOnlySaved(false)
    }

    const toggleSaved = () => {
        const nextSaved = !onlySaved
        setOnlySaved(nextSaved)
        if (nextSaved) setCategory('Todas')
    }

    const categories = ['Todas', ...new Set(PRODUCTS.map((product) => product.category))]

    const visible = useMemo(() => {
        const term = query.trim().toLowerCase()
        return PRODUCTS.filter((product) => {
            const matchesCategory = category === 'Todas' || product.category === category
            const matchesQuery =
                term.length === 0 ||
                product.name.toLowerCase().includes(term) ||
                product.description.toLowerCase().includes(term)
            const matchesSaved = !onlySaved || favorites.includes(product.id)
            return matchesCategory && matchesQuery && matchesSaved
        })
    }, [category, query, onlySaved, favorites])

    return (
        <section id="coleccion" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-kary-600">
                        La colección
                    </p>
                    <h2 className="text-4xl font-bold sm:text-5xl">
                        Elegí la tuya.
                        <span className="text-gradient"> Hoy.</span>
                    </h2>
                </div>
                <label className="w-full md:max-w-xs">
                    <span className="sr-only">Buscar remera</span>
                    <input
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Buscar básica, oversize..."
                        className="h-12 w-full rounded-full border border-kary-100 bg-white px-5 text-sm outline-none ring-kary-600/30 placeholder:text-muted focus:ring-2"
                    />
                </label>
            </div>

            <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
                {categories.map((item) => (
                    <button
                        key={item}
                        type="button"
                        onClick={() => selectCategory(item)}
                        className={
                            item === category
                                ? 'shrink-0 rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-white'
                                : 'shrink-0 rounded-full bg-white px-4 py-2 text-sm font-medium text-muted ring-1 ring-kary-100 hover:text-foreground'
                        }
                    >
                        {item}
                    </button>
                ))}
                <button
                    type="button"
                    onClick={toggleSaved}
                    className={
                        onlySaved
                            ? 'shrink-0 rounded-full bg-kary-600 px-4 py-2 text-sm font-semibold text-white'
                            : 'shrink-0 rounded-full bg-white px-4 py-2 text-sm font-medium text-muted ring-1 ring-kary-100 hover:text-foreground'
                    }
                >
                    Favoritas {favorites.length > 0 ? `(${favorites.length})` : ''}
                </button>
            </div>

            {visible.length > 0 ? (
                <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                    {visible.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                <div className="mt-12 rounded-[1.6rem] bg-white px-6 py-16 text-center ring-1 ring-kary-100">
                    <p className="font-display text-3xl font-bold">Nada coincide con esa búsqueda</p>
                    <button
                        type="button"
                        onClick={() => {
                            setQuery('')
                            setCategory('Todas')
                            setOnlySaved(false)
                        }}
                        className="mt-4 text-sm font-semibold text-kary-600 hover:underline"
                    >
                        Ver toda la colección
                    </button>
                </div>
            )}
        </section>
    )
}
