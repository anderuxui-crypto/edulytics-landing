import { Check, ArrowRight } from 'lucide-react';

export default function DashboardPreview() {
    return (
        <section className="bg-gray-50 py-24 overflow-hidden">
            <div className="mx-auto flex max-w-[1280px] flex-col gap-24 px-6 lg:px-10">
                {/* Block 1: Student Dashboard */}
                <div className="flex flex-col gap-12 lg:flex-row lg:items-center">
                    <div className="flex-1 order-2 lg:order-1">
                        <div className="relative rounded-xl bg-white p-2 shadow-2xl ring-1 ring-gray-900/5 perspective-1000 group">
                            <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-blue-400 to-indigo-500 opacity-20 blur group-hover:opacity-40 transition duration-1000"></div>
                            <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-gray-100">
                                <div
                                    className="absolute inset-0 bg-cover bg-top transition-transform duration-700 group-hover:scale-105"
                                    style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCI3hQDOupWNgRagyfju-OAwJpdIDmS1h1kPUnq4a5u94h1i_WJ0XN-Jlj7q7S7gUMU2SAvNRh_bzN2jCPF1bn4Z_NiEfHHLgFUQ-R06dzmnVRGywrTLskYn-8TGrvjCsN78YywK03N9iVHQ6cd-shwbpFl9pKViFYzYcrDyNBSNNkV-AsDjoJeBjtZUFYKSKHTSvkQJU6Mxo0-2eCR_CFI9y50bu9aW__aoNAdThdqBDg3c_rBvYrdQNQI8S71ZF_CXEMuJUQXAlgH')" }}
                                ></div>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 flex flex-col gap-6 order-1 lg:order-2 lg:pl-12">
                        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[--color-primary]">
                            Para el Alumnado
                        </div>
                        <h3 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                            Experiencia Estudiantil Simplificada
                        </h3>
                        <p className="text-lg text-gray-500 leading-relaxed">
                            Un portal intuitivo donde los estudiantes pueden acceder a sus tareas, consultar calificaciones históricas y revisar su horario de clases desde cualquier dispositivo móvil o tablet.
                        </p>
                        <ul className="flex flex-col gap-3">
                            <li className="flex items-center gap-3 text-gray-600">
                                <Check className="text-green-500 h-5 w-5" />
                                <span>Entrega de tareas online</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-600">
                                <Check className="text-green-500 h-5 w-5" />
                                <span>Visualización de notas en tiempo real</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Block 2: Admin Dashboard */}
                <div className="flex flex-col gap-12 lg:flex-row lg:items-center">
                    <div className="flex-1 flex flex-col gap-6 lg:pr-12 order-1">
                        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[--color-primary]">
                            Para la Dirección
                        </div>
                        <h3 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                            Panel de Control Administrativo
                        </h3>
                        <p className="text-lg text-gray-500 leading-relaxed">
                            Supervise el rendimiento de toda la institución a vista de pájaro. Gestione las finanzas, genere facturas automáticas y exporte reportes detallados para la secretaría de educación con unos pocos clics.
                        </p>
                        <button className="flex w-fit items-center gap-2 text-[--color-primary] font-bold hover:underline decoration-2 underline-offset-4 group">
                            Ver todas las funcionalidades
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </button>
                    </div>

                    <div className="flex-1 order-2">
                        <div className="relative rounded-xl bg-white p-2 shadow-2xl ring-1 ring-gray-900/5 group">
                            <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-400 opacity-20 blur group-hover:opacity-40 transition duration-1000"></div>
                            <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-gray-100">
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                    style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBdK8K4tJmvEfftKPg1MQQPDrP9bjRhllhVi3ye9r77OaDIe6mY9nRGNyRMS8mBIXRy-0Nq5SufmLWfsVj7UNN_XKAvRPo1Ai_O1XH6ckExt2GtHUIjg8oPCORPA32GBaTQDz4qHnnwn1PjMOaW8J-xWFSUcPC3XdsQoZz5A49gGTivFkdILwI4XltRmnWj8nSZDjZk3xOKo6HxkJOm8DZ1C8peHVOJNL3HQyWmt9ceG6O0oQvkyVFED0QcqbzW5CcqnCXEuvy_LrqL')" }}
                                ></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
