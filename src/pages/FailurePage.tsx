import { AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function FailurePage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
            <div className="inline-flex items-center justify-center h-24 w-24 rounded-full bg-red-100 mb-8">
                <AlertTriangle size={64} className="text-red-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
                El pago no se pudo completar
            </h1>
            <p className="text-gray-600 mb-10 max-w-md">
                Intentá nuevamente o contáctanos por WhatsApp para finalizar tu
                pedido.
            </p>
            <div className="flex gap-3">
                <Button
                    onClick={() => window.location.href = '/carrito'}
                    className="bg-kary-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-kary-700 transition-colors"
                >
                    Volver al carrito
                </Button>
                <a
                    href="https://wa.me/5493573402221"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-green-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors"
                >
                    <span>Contactar por WhatsApp</span>
                </a>
            </div>
        </div>
    )
}
