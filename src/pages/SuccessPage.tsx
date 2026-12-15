import { Link } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'

export default function SuccessPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
            <div className="inline-flex items-center justify-center h-24 w-24 rounded-full bg-green-100 mb-8">
                <CheckCircle2 size={64} className="text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
                ¡Pago aprobado!
            </h1>
            <p className="text-gray-600 mb-10 max-w-md">
                Tu pedido se ha registrado correctamente. Te enviaremos el
                comprobante por email en unos minutos.
            </p>
            <div className="flex gap-3">
                <Link
                    to="/"
                    className="bg-kary-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-kary-700 transition-colors"
                >
                    Volver a la tienda
                </Link>
                <button
                    onClick={() => window.location.href = '/'}
                    className="border border-kary-600 text-kary-600 px-8 py-3 rounded-xl font-semibold hover:bg-kary-600 hover:text-white transition-colors"
                >
                    Seguir comprando
                </button>
            </div>
        </div>
    )
}
