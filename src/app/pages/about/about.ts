import {Component} from '@angular/core';
import {CommonModule} from '@angular/common';
import {LucideAngularModule} from 'lucide-angular';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <!-- Page Header -->
    <section class="pt-32 pb-16 bg-mvn-dark relative overflow-hidden">
      <div class="container mx-auto px-6 text-center">
        <h1 class="text-4xl lg:text-6xl font-extrabold text-white mb-6">Sobre a MVN</h1>
        <p class="text-xl text-gray-300 max-w-2xl mx-auto italic">
          "Nossa missão é guiar empresas rumo à conformidade total, integrando tecnologia, engenharia e sustentabilidade."
        </p>
      </div>
      <div class="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div class="absolute top-10 right-10 w-96 h-96 bg-mvn-blue rounded-full blur-[100px]"></div>
      </div>
    </section>

    <!-- Vision vs Mission Section -->
    <section class="py-24 bg-white">
      <div class="container mx-auto px-6">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span class="text-mvn-blue font-bold tracking-[0.2em] uppercase text-sm mb-4 block">NOSSA ESSÊNCIA</span>
            <h2 class="text-4xl font-extrabold text-mvn-dark mb-8">Tradição em Inovação e Compromisso com o Futuro</h2>
            <div class="space-y-6 text-lg text-mvn-text leading-relaxed">
              <p>
                A MVN Consultoria & Engenharia consolidou-se no mercado como uma referência em soluções para Compliance ESG e Consultoria Ambiental. Fundada com o propósito de suprir a lacuna entre a complexidade regulatória e a execução técnica primorosa.
              </p>
              <p>
                Acreditamos que o agronegócio e a indústria são os pilares do desenvolvimento, mas sua perenidade depende de uma operação ética, segura e ambientalmente responsável.
              </p>
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div class="bg-mvn-light p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-shadow">
               <lucide-icon name="Target" class="w-10 h-10 text-mvn-blue mb-4"></lucide-icon>
               <h4 class="text-xl font-extrabold text-mvn-dark mb-4">Missão</h4>
               <p class="text-mvn-text text-sm leading-relaxed">Prover consultoria técnica e estratégica de alto nível, garantindo a conformidade e a sustentabilidade dos negócios de nossos clientes.</p>
            </div>
            <div class="bg-mvn-light p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-shadow">
               <lucide-icon name="Zap" class="w-10 h-10 text-mvn-blue mb-4"></lucide-icon>
               <h4 class="text-xl font-extrabold text-mvn-dark mb-4">Visão</h4>
               <p class="text-mvn-text text-sm leading-relaxed">Ser a principal parceira estratégica de empresas que buscam liderança no mercado através da excelência em ESG e Compliance.</p>
            </div>
            <div class="bg-mvn-dark p-8 rounded-3xl sm:col-span-2 text-white">
               <lucide-icon name="ShieldCheck" class="w-10 h-10 text-mvn-red mb-4"></lucide-icon>
               <h4 class="text-xl font-extrabold mb-4">Nossos Valores</h4>
               <ul class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-300">
                 <li class="flex items-center space-x-2">
                   <div class="w-1.5 h-1.5 bg-mvn-red rounded-full"></div>
                   <span>Ética e Transparência</span>
                 </li>
                 <li class="flex items-center space-x-2">
                   <div class="w-1.5 h-1.5 bg-mvn-red rounded-full"></div>
                   <span>Rigôr Técnico</span>
                 </li>
                 <li class="flex items-center space-x-2">
                   <div class="w-1.5 h-1.5 bg-mvn-red rounded-full"></div>
                   <span>Inovação Sustentável</span>
                 </li>
                 <li class="flex items-center space-x-2">
                   <div class="w-1.5 h-1.5 bg-mvn-red rounded-full"></div>
                   <span>Foco no Cliente</span>
                 </li>
               </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section class="py-24 bg-mvn-light">
      <div class="container mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="text-mvn-blue text-sm font-bold uppercase tracking-[0.3em] mb-4">NOSSO TIME</h2>
          <h3 class="text-4xl font-extrabold text-mvn-dark">Mentes Brilhantes em Sinergia</h3>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div *ngFor="let member of team" class="bg-white rounded-[2rem] overflow-hidden group">
            <div class="h-80 overflow-hidden">
               <img [src]="member.photo" [alt]="member.name" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer">
            </div>
            <div class="p-8 text-center">
              <h4 class="text-xl font-bold text-mvn-dark">{{member.name}}</h4>
              <p class="text-mvn-blue font-semibold text-sm mb-4">{{member.role}}</p>
              <p class="text-mvn-text text-sm leading-relaxed">{{member.bio}}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Impact Quote -->
    <section class="py-20 bg-mvn-blue">
      <div class="container mx-auto px-6 text-center">
        <div class="max-w-4xl mx-auto">
          <lucide-icon name="Building" class="w-16 h-16 text-white/20 mx-auto mb-8"></lucide-icon>
          <h4 class="text-2xl lg:text-4xl font-bold text-white leading-tight">
            "A engenharia moderna não se trata apenas de construir, mas de preservar e otimizar a relação entre o homem e o meio ambiente através da técnica."
          </h4>
        </div>
      </div>
    </section>
  `
})
export class About {
  team = [
    {
      name: 'Dr. Ricardo Mendes',
      role: 'CEO & Founder',
      photo: 'https://picsum.photos/seed/ceo/400/500',
      bio: 'Especialista em Direito Ambiental com 20 anos de experiência em regulação empresarial.'
    },
    {
      name: 'Engª. Letícia Rocha',
      role: 'Diretora Técnica',
      photo: 'https://picsum.photos/seed/cto/400/500',
      bio: 'Engenheira Ambiental dedicada à implementação de sistemas ESG em grandes indústrias.'
    },
    {
      name: 'Dr. Felipe Santos',
      role: 'Head de Compliance',
      photo: 'https://picsum.photos/seed/law/400/500',
      bio: 'Auditor líder em ISO 14001 e ISO 45001 com foco em SST para o agronegócio.'
    }
  ];
}
