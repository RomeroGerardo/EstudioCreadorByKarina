import { Outlet } from 'react-router-dom'
import { Toaster } from 'sonner'
import { Navbar } from './Navbar'
import { AnnouncementBar } from './AnnouncementBar'
import { Footer } from './Footer'
import { CartDrawer } from './CartDrawer'
import { FloatingWhatsApp } from './FloatingWhatsApp'

export function RootLayout() {
    return (
        <div className="flex min-h-screen flex-col">
            <div className="sticky top-0 z-50">
                <AnnouncementBar />
                <Navbar />
            </div>
            <main className="flex-1">
                <Outlet />
            </main>
            <Footer />
            <CartDrawer />
            <FloatingWhatsApp />
            <Toaster position="top-center" richColors />
        </div>
    )
}
