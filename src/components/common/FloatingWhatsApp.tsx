import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '@/lib/whatsapp'

export function FloatingWhatsApp() {
    return (
        <a
            href={whatsappLink('Hola Estudio Creador, quiero consultar por una remera.')}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Consultar por WhatsApp"
            className="fixed bottom-5 right-5 z-[55] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_rgba(37,211,102,0.4)] transition hover:scale-105 hover:bg-[#1ebe5a]"
        >
            <MessageCircle size={26} />
        </a>
    )
}
