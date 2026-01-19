import { Settings, MessageCircle, TrendingUp } from 'lucide-react';

export default function Features() {
    return (
        <section className="bg-white py-24" id="soluciones">
            <div className="mx-auto flex max-w-[1280px] flex-col gap-16 px-6 lg:px-10">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Soluciones Integrales</h2>
                    <p className="mt-4 text-lg text-gray-500">
                        Herramientas diseñadas específicamente para optimizar cada aspecto de su escuela, desde la admisión hasta la graduación.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {/* Card 1 */}
                    <div className="group flex flex-col items-start gap-4 rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
                        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-[--color-primary] group-hover:bg-[--color-primary] group-hover:text-white transition-colors">
                            <Settings className="h-8 w-8" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-900">Gestión Centralizada</h3>
                            <p className="mt-2 text-gray-500 leading-relaxed">
                                Administre matrículas, pagos, nómina docente y expedientes académicos en un solo sistema unificado y seguro.
                            </p>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="group flex flex-col items-start gap-4 rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
                        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-[--color-primary] group-hover:bg-[--color-primary] group-hover:text-white transition-colors">
                            <MessageCircle className="h-8 w-8" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-900">Comunicación Directa</h3>
                            <p className="mt-2 text-gray-500 leading-relaxed">
                                Conecte instantáneamente con padres y alumnos mediante notificaciones push, correos masivos y chat integrado.
                            </p>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="group flex flex-col items-start gap-4 rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
                        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-[--color-primary] group-hover:bg-[--color-primary] group-hover:text-white transition-colors">
                            <TrendingUp className="h-8 w-8" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-900">Reportes Inteligentes</h3>
                            <p className="mt-2 text-gray-500 leading-relaxed">
                                Tome decisiones estratégicas con paneles de control visuales que muestran la salud financiera y académica en tiempo real.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
