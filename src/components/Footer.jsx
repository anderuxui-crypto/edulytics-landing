import { Calendar } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-[#3b76f6] py-24 text-white" id="contacto">
            <div className="mx-auto flex max-w-[960px] flex-col items-center px-6 text-center">
                <h2 className="mb-6 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
                    ¿Listo para transformar su gestión escolar?
                </h2>
                <p className="mb-10 text-lg text-blue-100 max-w-2xl">
                    Únase a más de 500 instituciones educativas que ya han modernizado sus procesos con EduLytics.
                </p>
                <a href="https://wa.me/51907658240?text=Hola,%20Andersson.%20Me%20interesa%20conocer%20m%C3%A1s%20sobre%20EduLytics%20y%20solicitar%20una%20demo." target="_blank" rel="noopener noreferrer" className="group relative flex h-16 items-center justify-center gap-3 rounded-xl bg-[#fbbf24] px-8 text-lg font-bold text-gray-900 shadow-xl shadow-[#fbbf24]/30 transition-all hover:scale-105 hover:bg-[#f59e0b]">
                    <Calendar className="h-6 w-6" />
                    <span>Agendar Demo por WhatsApp Ahora</span>
                </a>

                <div className="mt-16 flex flex-col gap-8 w-full border-t border-white/20 pt-8 sm:flex-row sm:justify-between sm:items-center text-sm text-blue-100">
                    <div className="flex gap-6 justify-center sm:justify-start">
                        <a className="hover:text-[#fbbf24] transition-colors font-bold" href="#privacidad">Política de Privacidad</a>
                        <a className="hover:text-[#fbbf24] transition-colors font-bold" href="#terminos">Términos de Servicio</a>
                        <a className="hover:text-[#fbbf24] transition-colors font-bold" href="#ayuda">Ayuda</a>
                    </div>
                    <div className="text-center sm:text-right">
                        © 2026 EduLytics Inc. Todos los derechos reservados.
                    </div>
                </div>
            </div>
        </footer>
    );
}
