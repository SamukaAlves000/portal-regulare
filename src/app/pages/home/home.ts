import {Component} from '@angular/core';
import {CommonModule} from '@angular/common';
import {RouterLink} from '@angular/router';
import {LucideAngularModule} from 'lucide-angular';
import {trigger, transition, style, animate, query, stagger} from '@angular/animations';

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [CommonModule, RouterLink, LucideAngularModule],
    template: `
        <!-- Hero Section -->
        <section class="relative min-h-[70vh] flex items-center pt-20 overflow-hidden bg-mvn-dark">
            <!-- Background Elements -->
            <div class="absolute inset-0 z-0">
                <div class="absolute inset-0 bg-gradient-to-r from-mvn-blue/[0.05] via-mvn-blue/[0.02] to-transparent"></div>
                <!-- Abstract Shapes -->
                <div class="absolute top-[20%] right-[10%] w-[400px] h-[400px] bg-mvn-blue/[0.03] rounded-full blur-[100px] animate-pulse"></div>
                <div class="absolute bottom-[10%] left-[5%] w-[300px] h-[300px] bg-mvn-red/[0.03] rounded-full blur-[80px]"></div>

                <!-- Image with Overlay -->
                <div class="absolute top-0 right-0 w-full lg:w-1/2 h-full z-[-1] opacity-1">
                    <video
                            autoplay
                            muted
                            loop
                            playsinline
                            class="w-full h-full object-cover"
                    >
                        <source src="assets/videos/video.mp4" type="video/mp4">
                        Your browser does not support the video tag.
                    </video>
                    <div class="absolute inset-0 bg-gradient-to-r from-mvn-dark via-mvn-dark/40 to-transparent"></div>
                </div>
            </div>

            <div class="container mx-auto px-6 relative z-10">
                <div class="max-w-3xl" [@staggerFade]>
                    <div class="inline-flex items-center space-x-2 bg-mvn-blue/[0.03] border border-mvn-blue/10 text-mvn-blue px-4 py-2 rounded-full mb-8">
                        <span class="w-2 h-2 bg-mvn-blue rounded-full animate-ping"></span>
                        <span class="text-xs font-bold uppercase tracking-widest text-white/90">Especialistas em ESG & Compliance</span>
                    </div>

                    <h1 class="text-5xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
                        Consultoria <span class="text-mvn-blue">Ambiental</span>, <span class="text-white">SST</span> e Compliance <span class="text-mvn-red">ESG</span>
                    </h1>

                    <p class="text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl">
                        Soluções técnicas integradas para empresas atingirem excelência, conformidade legal e crescimento sustentável no mercado global.
                    </p>

                    <div class="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                        <a routerLink="/servicos" class="bg-mvn-blue text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-mvn-dark border border-mvn-blue transition-all transform hover:-translate-y-1 shadow-2xl shadow-mvn-blue/30 text-center">
                            Nossos Serviços
                        </a>
                        <a href="https://wa.me/5511999999999" target="_blank" class="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center space-x-2">
                            <lucide-icon name="MessageCircle" class="w-6 h-6"></lucide-icon>
                            <span>Fale via WhatsApp</span>
                        </a>
                    </div>

                    <div style="margin-bottom: 100px" class="mt-16 flex items-center space-x-8 opacity-50 grayscale hover:grayscale-0 transition-all cursor-default">
                        <div class="flex flex-col">
                            <span class="text-white font-bold text-2xl">15+</span>
                            <span class="text-gray-400 text-xs uppercase tracking-widest">Anos de Exp</span>
                        </div>
                        <div class="w-px h-10 bg-white/20"></div>
                        <div class="flex flex-col">
                            <span class="text-white font-bold text-2xl">500+</span>
                            <span class="text-gray-400 text-xs uppercase tracking-widest">Projetos</span>
                        </div>
                        <div class="w-px h-10 bg-white/20"></div>
                        <div class="flex flex-col">
                            <span class="text-white font-bold text-2xl">100%</span>
                            <span class="text-gray-400 text-xs uppercase tracking-widest">Conformidade</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Clients Slider (Static) -->
            <div class="mt-20 py-10 bg-white/5 backdrop-blur-sm border-t border-white/5 overflow-hidden">
                <div class="container mx-auto px-6">
                    <p class="text-center text-gray-500 text-xs font-bold uppercase tracking-[0.3em] mb-10">Empresas que confiam na MVN</p>
                    <div class="flex flex-wrap justify-center items-center gap-12 lg:gap-20 opacity-40 grayscale hover:grayscale-0 transition-all">
                        <div class="flex items-center space-x-2">
                            <lucide-icon name="Building" class="w-8 h-8 text-white"></lucide-icon>
                            <span class="text-xl font-bold text-white">AGROCORP</span>
                        </div>
                        <div class="flex items-center space-x-2">
                            <lucide-icon name="Building" class="w-8 h-8 text-white"></lucide-icon>
                            <span class="text-xl font-bold text-white">ECOINDUST</span>
                        </div>
                        <div class="flex items-center space-x-2">
                            <lucide-icon name="Building" class="w-8 h-8 text-white"></lucide-icon>
                            <span class="text-xl font-bold text-white">BIOVERDE</span>
                        </div>
                        <div class="flex items-center space-x-2">
                            <lucide-icon name="Building" class="w-8 h-8 text-white"></lucide-icon>
                            <span class="text-xl font-bold text-white">SOLLUS</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Bottom Wave -->
            <div class="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] transform rotate-180">
                <svg class="relative block w-full h-[60px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#F5F7FA"></path>
                </svg>
            </div>
        </section>

        <!-- Differentials Section -->
        <section class="py-24 bg-mvn-light overflow-hidden">
            <div class="container mx-auto px-6">
                <div class="text-center mb-20 max-w-3xl mx-auto">
                    <h2 class="text-mvn-blue text-sm font-bold uppercase tracking-[0.3em] mb-4">POR QUE ESCOLHER A MVN?</h2>
                    <h3 class="text-4xl lg:text-5xl text-mvn-dark font-extrabold mb-6">Expertise que gera resultados reais e sustentáveis</h3>
                    <p class="text-lg text-mvn-text">Nossa atuação é pautada pela integração multidisciplinar, garantindo segurança jurídica e vantagem competitiva.</p>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div *ngFor="let diff of differentials" class="bg-white p-10 rounded-3xl border border-gray-100 hover:border-mvn-blue/30 transition-all hover:shadow-2xl group">
                        <div class="w-16 h-16 bg-mvn-light rounded-2xl flex items-center justify-center mb-8 group-hover:bg-mvn-blue transition-colors">
                            <lucide-icon [name]="diff.icon" class="w-8 h-8 text-mvn-blue group-hover:text-white transition-colors"></lucide-icon>
                        </div>
                        <h4 class="text-xl font-bold text-mvn-dark mb-4">{{diff.title}}</h4>
                        <p class="text-mvn-text leading-relaxed">{{diff.description}}</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Services Preview -->
        <section class="py-24 bg-white">
            <div class="container mx-auto px-6">
                <div class="flex flex-col lg:flex-row justify-between items-end mb-16 space-y-6 lg:space-y-0">
                    <div class="max-w-2xl">
                        <h2 class="text-mvn-red text-sm font-bold uppercase tracking-[0.3em] mb-4">NOSSAS SOLUÇÕES</h2>
                        <h3 class="text-4xl lg:text-5xl text-mvn-dark font-extrabold">Serviços estratégicos para o seu negócio</h3>
                    </div>
                    <a routerLink="/servicos" class="group flex items-center space-x-2 text-mvn-blue font-bold text-lg hover:text-mvn-dark transition-colors">
                        <span>Ver todos os serviços</span>
                        <lucide-icon name="ArrowRight" class="w-5 h-5 group-hover:translate-x-2 transition-transform"></lucide-icon>
                    </a>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div *ngFor="let service of services" class="relative group h-[450px] overflow-hidden rounded-3xl cursor-pointer" routerLink="/servicos">
                        <img [src]="service.image" [alt]="service.title" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer">
                        <div class="absolute inset-0 bg-gradient-to-t from-mvn-dark via-mvn-dark/40 to-transparent"></div>
                        <div class="absolute bottom-0 left-0 p-8 w-full">
                            <div class="bg-mvn-blue w-12 h-12 rounded-xl flex items-center justify-center mb-4 transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                <lucide-icon [name]="service.icon" class="w-6 h-6 text-white"></lucide-icon>
                            </div>
                            <h4 class="text-2xl font-bold text-white mb-2">{{service.title}}</h4>
                            <p class="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500">{{service.shortDesc}}</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- About Small Section -->
        <section class="py-24 bg-mvn-light overflow-hidden">
            <div class="container mx-auto px-6">
                <div class="flex flex-col lg:flex-row items-center gap-16">
                    <div class="lg:w-1/2 relative">
                        <div class="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
                            <img src="https://picsum.photos/seed/mvn-team/800/1000" alt="MVN Team" class="w-full object-cover h-[600px]" referrerPolicy="no-referrer">
                        </div>
                        <div class="absolute -top-10 -left-10 w-40 h-40 bg-mvn-red/10 rounded-full blur-3xl z-0"></div>
                        <div class="absolute -bottom-10 -right-10 w-60 h-60 bg-mvn-blue/10 rounded-full blur-3xl z-0"></div>

                        <!-- Floating Stat -->
                        <div class="absolute bottom-10 -right-8 bg-white p-8 rounded-2xl shadow-2xl z-20 hidden md:block">
                            <span class="block text-4xl font-extrabold text-mvn-blue">100%</span>
                            <span class="text-sm font-bold text-mvn-dark uppercase tracking-widest">Foco em ESG</span>
                        </div>
                    </div>

                    <div class="lg:w-1/2">
                        <h2 class="text-mvn-blue text-sm font-bold uppercase tracking-[0.3em] mb-4">SOBRE A MVN</h2>
                        <h3 class="text-4xl lg:text-5xl text-mvn-dark font-extrabold mb-8 leading-tight">Excelência em Consultoria para um Mundo em Transformação</h3>
                        <p class="text-lg text-mvn-text mb-6">
                            A MVN Consultoria & Engenharia nasceu da necessidade de integrar competências técnicas de alto nível com uma visão estratégica voltada para a sustentabilidade e conformidade legal.
                        </p>
                        <p class="text-lg text-mvn-text mb-10">
                            Atuamos como um braço estratégico dos nossos clientes, auxiliando na antecipação de riscos e na implementação de soluções que unem desenvolvimento econômico com respeito ao meio ambiente e à sociedade.
                        </p>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                            <div class="flex items-start space-x-3">
                                <lucide-icon name="CheckCircle2" class="w-6 h-6 text-mvn-green"></lucide-icon>
                                <span class="font-bold text-mvn-dark">Metodologia Exclusiva</span>
                            </div>
                            <div class="flex items-start space-x-3">
                                <lucide-icon name="CheckCircle2" class="w-6 h-6 text-mvn-green"></lucide-icon>
                                <span class="font-bold text-mvn-dark">Relatórios de Alta Precisão</span>
                            </div>
                            <div class="flex items-start space-x-3">
                                <lucide-icon name="CheckCircle2" class="w-6 h-6 text-mvn-green"></lucide-icon>
                                <span class="font-bold text-mvn-dark">Time Multidisciplinar</span>
                            </div>
                            <div class="flex items-start space-x-3">
                                <lucide-icon name="CheckCircle2" class="w-6 h-6 text-mvn-green"></lucide-icon>
                                <span class="font-bold text-mvn-dark">Visão Estratégica 360°</span>
                            </div>
                        </div>
                        <a routerLink="/sobre" class="inline-flex items-center space-x-3 bg-mvn-dark text-white px-8 py-4 rounded-xl font-bold hover:bg-mvn-blue transition-all group">
                            <span>Saiba mais sobre nós</span>
                            <lucide-icon name="ArrowRight" class="w-5 h-5 group-hover:translate-x-2 transition-transform"></lucide-icon>
                        </a>
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA Section -->
        <section class="py-20">
            <div class="container mx-auto px-6">
                <div class="bg-mvn-blue rounded-[3rem] p-12 lg:p-20 relative overflow-hidden flex flex-col items-center text-center">
                    <div class="absolute top-0 right-0 w-1/2 h-full bg-white opacity-5 transform rotate-12 translate-x-20"></div>
                    <div class="absolute bottom-0 left-0 w-64 h-64 border-[40px] border-white/5 rounded-full -translate-x-20 translate-y-20"></div>

                    <h3 class="text-3xl lg:text-5xl font-extrabold text-white mb-8 relative z-10 max-w-4xl">
                        Sua empresa pronta para crescer com segurança jurídica, ambiental e estratégica.
                    </h3>
                    <p class="text-white/80 text-xl mb-12 relative z-10 max-w-2xl">
                        Agende agora um diagnóstico preliminar com nossos especialistas e descubra como elevar o patamar do seu negócio.
                    </p>
                    <div class="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 relative z-10">
                        <a routerLink="/contato" class="bg-white text-mvn-blue px-10 py-5 rounded-2xl font-bold text-xl hover:scale-105 transition-transform shadow-2xl">
                            Solicitar Diagnóstico
                        </a>
                        <a href="https://wa.me/5511999999999" class="bg-transparent border-2 border-white/30 text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-white/10 transition-all">
                            Falar pelo WhatsApp
                        </a>
                    </div>
                </div>
            </div>
        </section>

        <!-- Maps & Contact Summary Section -->
        <section class="py-24 bg-white border-t border-gray-100">
            <div class="container mx-auto px-6">
                <div class="flex flex-col lg:flex-row gap-16">
                    <div class="lg:w-1/3">
                        <h2 class="text-mvn-blue text-sm font-bold uppercase tracking-[0.3em] mb-4">ONDE ESTAMOS</h2>
                        <h3 class="text-4xl text-mvn-dark font-extrabold mb-8">Nossa Base Estratégica</h3>

                        <div class="space-y-8">
                            <div class="flex items-start space-x-4">
                                <div class="w-12 h-12 bg-mvn-light rounded-xl flex items-center justify-center flex-shrink-0">
                                    <lucide-icon name="MapPin" class="w-6 h-6 text-mvn-blue"></lucide-icon>
                                </div>
                                <div>
                                    <h5 class="font-bold text-mvn-dark text-lg mb-1">Endereço</h5>
                                    <p class="text-mvn-text text-base">Edifício Corporate, Sala 204 <br> Av. Brigadeiro Faria Lima, 1500 <br> São Paulo - SP</p>
                                </div>
                            </div>

                            <div class="flex items-start space-x-4">
                                <div class="w-12 h-12 bg-mvn-light rounded-xl flex items-center justify-center flex-shrink-0">
                                    <lucide-icon name="Clock" class="w-6 h-6 text-mvn-blue"></lucide-icon>
                                </div>
                                <div>
                                    <h5 class="font-bold text-mvn-dark text-lg mb-1">Horário de Atendimento</h5>
                                    <p class="text-mvn-text text-base">Segunda à Sexta <br> 08:30h às 18:00h</p>
                                </div>
                            </div>

                            <div class="flex items-start space-x-4">
                                <div class="w-12 h-12 bg-mvn-light rounded-xl flex items-center justify-center flex-shrink-0">
                                    <lucide-icon name="Mail" class="w-6 h-6 text-mvn-blue"></lucide-icon>
                                </div>
                                <div>
                                    <h5 class="font-bold text-mvn-dark text-lg mb-1">E-mail Comercial</h5>
                                    <p class="text-mvn-text text-base">contato@mvnconsultoria.com.br <br> projetos@mvnconsultoria.com.br</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="lg:w-2/3 h-[500px] rounded-3xl overflow-hidden shadow-xl border-8 border-mvn-light grayscale hover:grayscale-0 transition-all duration-500">
                        <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1975870072384!2d-46.68522302381285!3d-23.560645678800163!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce5799990ee58b%3A0xc3f60b4317ce0196!2sAv.%20Brig.%20Faria%20Lima%2C%201500%20-%20Jardim%20Paulistano%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2001451-001!5e0!3m2!1spt-BR!2sbr!4v1713630000000!5m2!1spt-BR!2sbr"
                                width="100%"
                                height="100%"
                                style="border:0;"
                                allowfullscreen=""
                                loading="lazy"
                                referrerpolicy="no-referrer-when-downgrade">
                        </iframe>
                    </div>
                </div>
            </div>
        </section>
    `,
    styles: [`
        :host {
            display: block;
        }
    `],
    animations: [
        trigger('staggerFade', [
            transition(':enter', [
                query('*', [
                    style({opacity: 0, transform: 'translateY(20px)'}),
                    stagger(100, [
                        animate('600ms ease-out', style({opacity: 1, transform: 'translateY(0)'}))
                    ])
                ], {optional: true})
            ])
        ])
    ]
})
export class Home {
    differentials = [
        {
            icon: 'Users',
            title: 'Especialistas Multidisciplinares',
            description: 'Corpo técnico composto por engenheiros, advogados e consultores ambientais sêniores.'
        },
        {
            icon: 'Target',
            title: 'Foco em Resultados',
            description: 'Soluções pragmáticas que visam a eficiência operacional e o retorno do investimento.'
        },
        {
            icon: 'ShieldCheck',
            title: 'Compliance Estratégico',
            description: 'Gestão de riscos proativa para garantir conformidade legal ininterrupta.'
        },
        {
            icon: 'Zap',
            title: 'Atendimento Personalizado',
            description: 'Cada projeto é único. Desenvolvemos estratégias sob medida para sua realidade.'
        },
        {
            icon: 'Leaf',
            title: 'Soluções para Agronegócio',
            description: 'Domínio completo da legislação agrária e ambiental aplicada ao produtor e indústria.'
        },
        {
            icon: 'BarChart3',
            title: 'Visão ESG Integrada',
            description: 'Implementação de métricas Ambientais, Sociais e de Governança com foco institucional.'
        }
    ];

    services = [
        {
            title: 'Consultoria Ambiental',
            icon: 'Leaf',
            shortDesc: 'Licenciamento, outorgas e gestão de passivos com alta precisão técnica.',
            image: 'https://picsum.photos/seed/env/600/800'
        },
        {
            title: 'Compliance ESG',
            icon: 'LineChart',
            shortDesc: 'Estratégia integrada para governança e impacto socioambiental positivo.',
            image: 'https://picsum.photos/seed/esg/600/800'
        },
        {
            title: 'Gestão SST',
            icon: 'Stethoscope',
            shortDesc: 'Saúde e segurança completa para sua força de trabalho em conformidade com o eSocial.',
            image: 'https://picsum.photos/seed/safety/600/800'
        },
        {
            title: 'Regulação Empresarial',
            icon: 'Gavel',
            shortDesc: 'Apoio jurídico-administrativo para operação em mercados altamente regulados.',
            image: 'https://picsum.photos/seed/legal/600/800'
        },
        {
            title: 'Licenciamento',
            icon: 'FileCheck',
            shortDesc: 'Agilidade nos processos de autorização junto aos órgãos competentes.',
            image: 'https://picsum.photos/seed/paper/600/800'
        },
        {
            title: 'Agronegócio',
            icon: 'Wheat',
            shortDesc: 'Gestão estratégica para propriedades rurais e agroindústrias modernas.',
            image: 'https://picsum.photos/seed/field/600/800'
        }
    ];
}
