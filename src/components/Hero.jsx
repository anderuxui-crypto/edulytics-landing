import { CheckCircle } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative flex min-h-[600px] w-full items-center bg-gradient-to-br from-[#3b76f6] to-[#2563eb] py-20 lg:py-32">
            {/* Abstract Background Shapes */}
            <div className="absolute inset-0 overflow-hidden opacity-10">
                <div className="absolute -right-20 -top-20 h-[500px] w-[500px] rounded-full bg-white blur-3xl"></div>
                <div className="absolute -left-20 bottom-0 h-[300px] w-[300px] rounded-full bg-white blur-3xl"></div>
            </div>

            <div className="relative mx-auto flex w-full max-w-[1280px] flex-col gap-12 px-6 lg:flex-row lg:items-center lg:gap-16 lg:px-10">
                {/* Hero Text */}
                <div className="flex flex-1 flex-col gap-8 text-white lg:max-w-xl animate-fade-in">
                    <div className="flex flex-col gap-4">
                        <h1 className="text-4xl font-black leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl [text-shadow:_0_2px_12px_rgb(0_0_0_/_20%)]">
                            Tome el{' '}
                            <span className="bg-gradient-to-r from-[#fbbf24] via-[#f59e0b] to-[#fbbf24] bg-clip-text text-transparent animate-gradient">
                                control total
                            </span>{' '}
                            de su institución educativa
                        </h1>
                        <p className="text-lg font-normal text-blue-50/90 sm:text-xl leading-relaxed">
                            Simplifique la administración, mejore la comunicación con los padres y tome decisiones estratégicas basadas en datos reales con nuestra plataforma integral.
                        </p>
                    </div>

                    <div className="flex flex-col gap-4 sm:flex-row">
                        <button className="group flex h-14 w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#fbbf24] px-8 text-base font-bold text-gray-900 shadow-lg shadow-[#fbbf24]/30 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#fbbf24]/40 hover:bg-[#f59e0b] hover:scale-105">
                            <span>Solicitar Demo por WhatsApp</span>
                            <span className="text-xl transition-transform group-hover:scale-110">📲</span>
                        </button>
                    </div>

                    <div className="flex items-center gap-4 text-sm font-medium text-blue-100">
                        <div className="flex items-center gap-1">
                            <CheckCircle className="text-[--color-accent] h-5 w-5" />
                            <span>Implementación rápida</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <CheckCircle className="text-[--color-accent] h-5 w-5" />
                            <span>Sin tarjeta de crédito</span>
                        </div>
                    </div>
                </div>

                {/* Hero Image */}
                <div className="relative flex flex-1 justify-center lg:justify-end">
                    <div className="relative w-full max-w-[600px] aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl bg-white/10 backdrop-blur-sm border border-white/20">
                        {/* Image Placeholder for Director */}
                        <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBFXz3e6ot7Dn8TVU6g9kw2-Zn2y78Ahv2kO_QJYg4frFiwN8OAOIxjmlkZDtWhvFxwkxOUnjPSAfB7aBpzqego9f7U_j3XSVK22AjzjHrvLtZ8H92SFmMpG7XQZMCFXqjpcdYvTuhlHTRPjHVY8eVk38J0zJsweDaBYZDFnvDCnhTXVkvlBeYOf6Ydwwj8SsvkKGaJD6spKNpw5zzz511ag-pceDG30CwkBcxCx7GwnK6N2hj8uWaOk3dgeXdGMIpe4yWKCbj6VG_c')" }}
                        ></div>

                        {/* Floating Badge Overlay */}
                        <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/95 backdrop-blur-md rounded-xl shadow-lg border border-gray-100 hidden sm:flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Eficiencia Administrativa</p>
                                <p className="text-lg font-bold text-gray-900">+45% este mes</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
