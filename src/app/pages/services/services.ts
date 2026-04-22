import {Component} from '@angular/core';
import {CommonModule} from '@angular/common';
import {RouterLink} from '@angular/router';
import {LucideAngularModule} from 'lucide-angular';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule],
  template: `
    <!-- Page Header -->
    <section class="pt-32 pb-16 bg-mvn-light relative overflow-hidden">
      <div class="container mx-auto px-6">
        <h1 class="text-4xl lg:text-6xl font-extrabold text-mvn-dark mb-6">Nossos Serviços</h1>
        <p class="text-xl text-mvn-text max-w-2xl">
          Soluções completas e integradas de consultoria e engenharia para elevar o patamar de conformidade da sua empresa.
        </p>
      </div>
    </section>

    <!-- Services Detailed List -->
    <section class="py-24 bg-white">
      <div class="container mx-auto px-6">
        <div class="grid grid-cols-1 gap-20">
          <div *ngFor="let service of detailedServices; let i = index" 
               class="flex flex-col lg:flex-row items-center gap-16 group"
               [ngClass]="{'lg:flex-row-reverse': i % 2 !== 0}">
            
            <div class="lg:w-1/2 relative">
               <div class="rounded-[2.5rem] overflow-hidden shadow-2xl relative z-10">
                 <img [src]="service.image" [alt]="service.title" class="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer">
               </div>
               <div class="absolute -inset-4 bg-mvn-blue/5 rounded-[3rem] -z-0"></div>
            </div>

            <div class="lg:w-1/2">
              <div class="w-16 h-16 bg-mvn-blue/10 rounded-2xl flex items-center justify-center mb-8">
                <lucide-icon [name]="service.icon" class="w-8 h-8 text-mvn-blue"></lucide-icon>
              </div>
              <h2 class="text-3xl lg:text-4xl font-extrabold text-mvn-dark mb-6 leading-tight">{{service.title}}</h2>
              <p class="text-lg text-mvn-text mb-8 leading-relaxed">
                {{service.fullDesc}}
              </p>
              
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                <div *ngFor="let item of service.features" class="flex items-center space-x-3">
                   <lucide-icon name="CheckCircle2" class="w-5 h-5 text-mvn-green"></lucide-icon>
                   <span class="font-bold text-mvn-dark text-sm">{{item}}</span>
                </div>
              </div>

              <a routerLink="/contato" class="inline-flex items-center space-x-3 text-mvn-blue font-bold text-lg hover:text-mvn-dark group/link">
                 <span>Solicitar orçamento deste serviço</span>
                 <lucide-icon name="ArrowRight" class="w-6 h-6 group-hover/link:translate-x-2 transition-transform"></lucide-icon>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-24 bg-mvn-dark text-white text-center">
      <div class="container mx-auto px-6">
        <h3 class="text-3xl lg:text-5xl font-extrabold mb-8">Não encontrou o que procurava?</h3>
        <p class="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">Desenvolvemos consultorias personalizadas sob medida para desafios técnicos complexos.</p>
        <a routerLink="/contato" class="bg-mvn-red text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-white hover:text-mvn-red transition-all">
          Agendar Reunião Técnica
        </a>
      </div>
    </section>
  `
})
export class Services {
  detailedServices = [
    {
      title: 'Consultoria Ambiental',
      icon: 'Leaf',
      image: 'https://picsum.photos/seed/env-1/800/600',
      fullDesc: 'Apoiamos sua empresa em todas as etapas da gestão ambiental. Do licenciamento corretivo à implementação de sistemas de gestão avançados, nossa equipe garante que cada protocolo seja seguido com rigor técnico e agilidade processual.',
      features: ['Licenciamento (LP, LI, LO)', 'Outorgas d’água', 'Gestão de Resíduos', 'Recuperação de Áreas (PRAD)', 'Auditoria Ambiental', 'Monitoramento da Fauna']
    },
    {
      title: 'Compliance ESG',
      icon: 'LineChart',
      image: 'https://picsum.photos/seed/esg-1/800/600',
      fullDesc: 'Transformamos os pilares Ambiental, Social e de Governança em ativos estratégicos. Nosso foco é criar valor compartilhado, mitigando riscos e posicionando sua marca como líder em sustentabilidade no mercado internacional.',
      features: ['Matriz de Materialidade', 'Relatórios de Sustentabilidade', 'Cálculo de Pegada de Carbono', 'Políticas Anticorrupção', 'Inclusão e Diversidade', 'Due Diligence ESG']
    },
    {
      title: 'Saúde e Segurança (SST)',
      icon: 'Stethoscope',
      image: 'https://picsum.photos/seed/sst-1/800/600',
      fullDesc: 'Garantimos a proteção do seu maior capital: as pessoas. Atuamos na gestão completa da segurança ocupacional, integrando os requisitos legais com as demandas do eSocial, reduzindo riscos de acidentes e passivos trabalhistas.',
      features: ['PGR e PCMSO', 'Envio de Eventos eSocial', 'Laudos de Insalubridade', 'Treinamentos de NR’s', 'Ginástica Laboral', 'Auditoria de Segurança']
    },
    {
      title: 'Gestão para Agronegócio',
      icon: 'Wheat',
      image: 'https://picsum.photos/seed/agro-1/800/600',
      fullDesc: 'O agronegócio moderno exige precisão e conformidade. Atuamos na regularização fundiária, gestão ambiental de propriedades e implementação de certificações que abrem portas para novos mercados e financiamentos verdes.',
      features: ['CAR e Georreferenciamento', 'Gestão de APPs e Reservas', 'Crédito de Carbono Agro', 'Certificações Internacionais', 'Uso Sustentável de Solo', 'Plano Safra Verde']
    }
  ];
}
