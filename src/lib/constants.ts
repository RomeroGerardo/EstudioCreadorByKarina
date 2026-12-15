export interface ColorVariant {
    name: string
    hex: string
}

export interface Product {
    id: string
    name: string
    price: number
    image: string
    category: string
    stock: number
    description: string
    detail: string
    colors: ColorVariant[]
}

export const SIZES = ['S', 'M', 'L', 'XL'] as const
export type Size = (typeof SIZES)[number]

export const MODEL_TYPES = ['Femenino', 'Masculino', 'Niños'] as const
export type ModelType = (typeof MODEL_TYPES)[number]

/**
 * Imágenes de referencia de modelos para el demo.
 * Cuando el cliente envíe las fotos reales de las remeras puestas,
 * se reemplazan estas URLs por las definitivas.
 */
export const MODEL_IMAGES: Record<ModelType, string> = {
    Femenino:
        'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=700&q=80',
    Masculino:
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=80',
    Niños:
        'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=700&q=80',
}

export const PRODUCTS: Product[] = [
    {
        id: 'remera-1',
        name: 'Remera Básica',
        price: 25000,
        image: '/images/remera-1.jpg',
        category: 'Mujer',
        stock: 5,
        description: 'El básico que se usa toda la semana.',
        detail: 'Calce cómodo, tela suave y un color que combina con todo. Pensada para el día a día, sin perder presencia.',
        colors: [
            { name: 'Negro', hex: '#111111' },
            { name: 'Blanco', hex: '#f5f5f5' },
            { name: 'Beige', hex: '#d9c6a5' },
        ],
    },
    {
        id: 'remera-2',
        name: 'Remera Estampada',
        price: 25000,
        image: '/images/remera-2.jpg',
        category: 'Mujer',
        stock: 3,
        description: 'Estampa de autor, lista para salir.',
        detail: 'La pieza que se nota primero. Estampa cuidada y tela suave, con el corte que Estudio Creador usa en toda la colección.',
        colors: [
            { name: 'Rosa', hex: '#db2777' },
            { name: 'Negro', hex: '#111111' },
            { name: 'Celeste', hex: '#a8c8e8' },
        ],
    },
    {
        id: 'remera-3',
        name: 'Remera Oversize',
        price: 25000,
        image: '/images/remera-3.jpg',
        category: 'Unisex',
        stock: 4,
        description: 'Caída holgada, hombros relajados.',
        detail: 'Se usa sola o encima de todo. El corte oversize deja aire en el cuerpo y se ve bien de mañana o de noche.',
        colors: [
            { name: 'Crema', hex: '#f3e9d2' },
            { name: 'Negro', hex: '#111111' },
            { name: 'Verde', hex: '#4a5d4a' },
        ],
    },
    {
        id: 'remera-4',
        name: 'Remera Cuello V',
        price: 25000,
        image: '/images/remera-4.jpg',
        category: 'Mujer',
        stock: 2,
        description: 'Escote en V que alarga la silueta.',
        detail: 'Liviana y fácil de combinar. El cuello en V marca el look sin complicarlo.',
        colors: [
            { name: 'Blanco', hex: '#f5f5f5' },
            { name: 'Negro', hex: '#111111' },
            { name: 'Rojo', hex: '#b91c1c' },
        ],
    },
]

export const LOGO = '/images/logo.jpg'
export const BRAND_NAME = 'Estudio Creador'
export const BRAND_OWNER = 'By Karina Benitez'
export const BRAND_TAGLINE = 'DTF Textil • DTF UV'
export const WHATSAPP_PHONE = '5493573402221'

export const HERO_PRODUCT_ID = 'remera-2'

/* Beneficios de compra — inspirados en tiendas de fábrica como Juvia */
export const FREE_SHIPPING_THRESHOLD = 50000
export const INSTALLMENTS = 12
export const PICKUP_INFO = 'Retiro gratis en el local'
export const EXCHANGE_POLICY = 'Cambios y devoluciones dentro de 30 días'
export const PAYMENT_METHODS = [
    'Mercado Pago',
    'Visa',
    'Mastercard',
    'American Express',
    'Pago Fácil',
    'Rapipago',
]
