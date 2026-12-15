import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFoundPage() {
    return (
        <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-kary-600">Error 404</p>
            <h1 className="mt-2 font-display text-4xl font-bold">No encontramos esta página</h1>
            <p className="mt-3 text-muted">
                Puede que el link haya cambiado o que la remera ya no esté disponible.
            </p>
            <Link
                to="/"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-kary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-kary-700"
            >
                <ArrowLeft size={16} /> Volver a la colección
            </Link>
        </div>
    )
}
