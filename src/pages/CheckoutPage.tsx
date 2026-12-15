import { useState } from 'react'
import { useNavigate, Link, useLocation } from 'react-router-dom'
import { useAppStore } from '@/store/useAppStore'
import { formatPriceARS } from '@/lib/utils'
import { ArrowLeft, CheckCircle2, CreditCard, Phone, AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function CheckoutPage() {
    const navigate = useNavigate()
    const location = useLocation()
    const { cart, total } = useAppStore()

    const [step, setStep] = useState<'form' | 'payment' | 'result'>('form')
    const [result, setResult] = useState<'success' | 'failure' | null>(null)

    if (cart.length === 0) {
        navigate('/')
        return null
    }

    // Detectar si venimos de la simulación de MP
    const searchParams = new URLSearchParams(location.search)
    const mpStatus = searchParams.get('status')
    if (mpStatus && step === 'form') {
        setStep('result')
        setResult(mpStatus === 'approved' ? 'success' : 'failure')
    }

    const handleDemoPayment = () => {
        // Simular creación de preferencia de Mercado Pago (demo)
        // En modo demo: redirigimos a /exito si aprobado, /fallo si no
        const approved = true
        setStep('result')
        setResult(approved ? 'success' : 'failure')
    }

    return (
        <div className="py-10">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                <Link
                    to="/carrito"
                    className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-kary-600 mb-6"
                >
                    <ArrowLeft size={16} /> Volver al carrito
                </Link>

                {step === 'form' && (
                    <div className="grid lg:grid-cols-12 gap-8">
                        <div className="lg:col-span-7 space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Resumen del pedido</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {cart.map((item) => (
                                            <div
                                                key={item.id}
                                                className="flex items-center gap-4 border-b pb-2 last:border-0"
                                            >
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="w-12 h-12 object-cover rounded"
                                                />
                                                <div className="flex-1">
                                                    <p className="text-sm font-medium text-gray-900">
                                                        {item.name}
                                                    </p>
                                                    <p className="text-xs text-gray-500">
                                                        Talle {item.size} · x{item.quantity}
                                                    </p>
                                                </div>
                                                <span className="text-sm font-medium">
                                                    {formatPriceARS(
                                                        item.price * item.quantity,
                                                    )}
                                                </span>
                                            </div>
                                        ))}
                                        <div className="mt-4 flex justify-between text-lg font-bold border-t pt-2">
                                            <span>Total</span>
                                            <span className="text-kary-600">
                                                {formatPriceARS(total())}
                                            </span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <div className="space-y-3">
                                <div className="flex items-center gap-3 text-sm text-gray-600 mb-4">
                                    <CreditCard size={18} className="text-kary-600" />
                                    <span>
                                        Pagar con <strong>Mercado Pago</strong>
                                    </span>
                                </div>
                                <Button
                                    onClick={handleDemoPayment}
                                    className="w-full bg-kary-600 hover:bg-kary-700 text-lg py-3 font-semibold shadow-lg"
                                >
                                    Pagar con Mercado Pago (Demo)
                                </Button>
                                <p className="text-xs text-gray-400 text-center">
                                    Modo demo — no se procesan pagos reales
                                </p>
                            </div>
                        </div>

                        <div className="lg:col-span-5 space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Datos de contacto</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="space-y-2">
                                        <label className="block text-sm font-medium text-gray-700">
                                            Nombre y apellido
                                        </label>
                                        <input
                                            type="text"
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-kary-600"
                                            placeholder="Juan Pérez"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="block text-sm font-medium text-gray-700">
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-kary-600"
                                            placeholder="juan@email.com"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="block text-sm font-medium text-gray-700">
                                            Teléfono
                                        </label>
                                        <input
                                            type="tel"
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-kary-600"
                                            placeholder="351 1234567"
                                        />
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-green-600">
                                        <CheckCircle2 size={16} />
                                        <span>Envío a domicilio en todo el país</span>
                                    </div>
                                </CardContent>
                            </Card>

                            <div className="space-y-3">
                                <div className="flex items-center gap-3 text-sm text-gray-600">
                                    <Phone size={18} className="text-green-500" />
                                    <div>
                                        <span className="font-medium">Consultas por WhatsApp</span>
                                        <p className="text-gray-500">
                                            {`+54 9 357 340-2221`}
                                        </p>
                                    </div>
                                </div>
                                <div className="p-4 rounded-lg bg-amber-50 border border-amber-100">
                                    <div className="flex items-start gap-3">
                                        <AlertTriangle size={18} className="text-amber-600 mt-0.5" />
                                        <div>
                                            <p className="text-sm font-medium text-amber-800">
                                                Demo de presentación
                                            </p>
                                            <p className="text-xs text-amber-700 mt-1">
                                                Esta tienda es un demo para mostrar al
                                                cliente. Los pagos no son reales.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {step === 'result' && result === 'success' && (
                    <div className="text-center py-20">
                        <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-green-100 mb-6">
                            <CheckCircle2 size={40} className="text-green-600" />
                        </div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-2">
                            ¡Pago aprobado!
                        </h2>
                        <p className="text-gray-600 mb-8">
                            Tu pedido se ha registrado correctamente. Te enviaremos
                            el comprobante por email.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                            <Link
                                to="/"
                                className="bg-kary-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-kary-700 transition-colors"
                            >
                                Volver a la tienda
                            </Link>
                            <Link
                                to="/"
                                className="border border-kary-600 text-kary-600 px-6 py-3 rounded-xl font-semibold hover:bg-kary-600 hover:text-white transition-colors"
                            >
                                Seguir comprando
                            </Link>
                        </div>
                    </div>
                )}

                {step === 'result' && result === 'failure' && (
                    <div className="text-center py-20">
                        <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-red-100 mb-6">
                            <AlertTriangle size={40} className="text-red-600" />
                        </div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-2">
                            El pago no se pudo completar
                        </h2>
                        <p className="text-gray-600 mb-8">
                            Intentá nuevamente o contáctanos por WhatsApp para
                            finalizar tu pedido.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                            <Button
                                onClick={() => navigate('/carrito')}
                                className="bg-kary-600 text-white"
                            >
                                Volver al carrito
                            </Button>
                            <a
                                href={`https://wa.me/5493573402221`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700"
                            >
                                <Phone size={18} /> Contactar por WhatsApp
                            </a>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
