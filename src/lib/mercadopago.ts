/**
 * Mercado Pago — modo DEMO
 * Esta implementación simula la creación de una preferencia de pago.
 * NO conecta con la API real de Mercado Pago. Úsala solo para mostrar
 * el flujo al cliente. Cuando se confirme, reemplaza esta lógica por el SDK oficial.
 */

export interface DemoPreference {
    id: string
    init_point: string
    sandbox_init_point: string
}

export interface CheckoutItem {
    id: string
    title: string
    quantity: number
    unit_price: number
    currency_id: 'ARS'
}

/**
 * Crea una preferencia "demo" y devuelve una URL simulada.
 * En modo real, aquí llamarías a /checkout/preferences de Mercado Pago.
 */
export function createDemoPreference(items: CheckoutItem[]): DemoPreference {
    const preferenceId = `demo-pref-${Date.now()}`
    const total = items.reduce((acc, item) => acc + item.unit_price * item.quantity, 0)

    // URL simulada: en producción sería el init_point de Mercado Pago
    const init_point = `/checkout/demo?preference_id=${preferenceId}&total=${total}`

    return {
        id: preferenceId,
        init_point,
        sandbox_init_point: init_point,
    }
}

/**
 * Simula el resultado del pago tras volver de Mercado Pago.
 * Devuelve true si el pago fue "aprobado" (demo: siempre aprobado salvo que se force fallo).
 */
export function simulatePaymentResult(approved: boolean = true): boolean {
    return approved
}
