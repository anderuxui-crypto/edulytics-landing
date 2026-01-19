import { Zap, Headphones, ShieldCheck } from 'lucide-react';

export default function TrustSection() {
    return (
        <section className="bg-white py-24" id="beneficios">
            <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-12 px-6 lg:px-10">
                <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl max-w-2xl">
                    Diseñado para Directores Visionarios
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
                    <div className="flex gap-4 p-6 rounded-xl bg-gray-50 border border-gray-100">
                        <div className="shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-[--color-accent]">
                            <Zap className="h-5 w-5" />
                        </div>
                        <div>
                            <h4 className="font-bold text-lg mb-1">Implementación Rápida</h4>
                            <p className="text-sm text-gray-500">Migramos sus datos y configuramos su escuela en menos de 48 horas.</p>
                        </div>
                    </div>

                    <div className="flex gap-4 p-6 rounded-xl bg-gray-50 border border-gray-100">
                        <div className="shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-[--color-accent]">
                            <Headphones className="h-5 w-5" />
                        </div>
                        <div>
                            <h4 className="font-bold text-lg mb-1">Soporte 24/7</h4>
                            <p className="text-sm text-gray-500">Equipo dedicado de especialistas listos para resolver cualquier duda.</p>
                        </div>
                    </div>

                    <div className="flex gap-4 p-6 rounded-xl bg-gray-50 border border-gray-100">
                        <div className="shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-[--color-accent]">
                            <ShieldCheck className="h-5 w-5" />
                        </div>
                        <div>
                            <h4 className="font-bold text-lg mb-1">Seguridad de Datos</h4>
                            <p className="text-sm text-gray-500">Encriptación de grado bancario y copias de seguridad automáticas diarias.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
