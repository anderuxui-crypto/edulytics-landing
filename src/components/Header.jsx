import { useState } from 'react';
import { School, Menu, X } from 'lucide-react';

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur-sm">
            <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between px-6 lg:px-10">
                {/* Logo */}
                <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[--color-primary] text-white">
                        <School className="h-5 w-5" />
                    </div>
                    <h2 className="text-xl font-bold leading-tight tracking-tight text-gray-900">EduLytics</h2>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    <a className="text-sm font-medium text-gray-900 hover:text-[--color-primary] transition-colors" href="#soluciones">
                        Soluciones
                    </a>
                    <a className="text-sm font-medium text-gray-900 hover:text-[--color-primary] transition-colors" href="#beneficios">
                        Beneficios
                    </a>
                    <a className="text-sm font-medium text-gray-900 hover:text-[--color-primary] transition-colors" href="#contacto">
                        Contacto
                    </a>
                </nav>

                {/* Desktop CTA */}
                <a href="https://wa.me/51907658240?text=Hola,%20Andersson.%20Me%20interesa%20conocer%20m%C3%A1s%20sobre%20EduLytics%20y%20solicitar%20una%20demo." target="_blank" rel="noopener noreferrer" className="hidden md:flex h-10 items-center justify-center rounded-xl border-2 border-[--color-primary] bg-transparent px-6 text-sm font-bold text-[--color-primary] transition-all hover:bg-[--color-primary] hover:text-white">
                    Solicitar Demo
                </a>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-gray-900"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden border-t border-gray-100 bg-white">
                    <nav className="flex flex-col px-6 py-4 space-y-4">
                        <a
                            className="text-sm font-medium text-gray-900 hover:text-[--color-primary] transition-colors py-2"
                            href="#soluciones"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Soluciones
                        </a>
                        <a
                            className="text-sm font-medium text-gray-900 hover:text-[--color-primary] transition-colors py-2"
                            href="#beneficios"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Beneficios
                        </a>
                        <a
                            className="text-sm font-medium text-gray-900 hover:text-[--color-primary] transition-colors py-2"
                            href="#contacto"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Contacto
                        </a>
                        <a href="https://wa.me/51907658240?text=Hola,%20Andersson.%20Me%20interesa%20conocer%20m%C3%A1s%20sobre%20EduLytics%20y%20solicitar%20una%20demo." target="_blank" rel="noopener noreferrer" className="flex h-10 items-center justify-center rounded-xl border-2 border-[--color-primary] bg-transparent px-6 text-sm font-bold text-[--color-primary] transition-all hover:bg-[--color-primary] hover:text-white">
                            Solicitar Demo
                        </a>
                    </nav>
                </div>
            )}
        </header>
    );
}
