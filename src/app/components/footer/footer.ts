import {Component} from '@angular/core';
import {CommonModule} from '@angular/common';
import {RouterLink} from '@angular/router';
import {LucideAngularModule} from 'lucide-angular';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule],
  template: `
    <footer class="bg-mvn-dark text-white pt-20 pb-10">
      <div class="container mx-auto px-6">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <!-- Company Info -->
          <div>
            <div class="flex items-center space-x-2 mb-6">
              <div class="w-10 h-10 bg-mvn-blue flex items-center justify-center rounded-lg">
                <span class="text-white font-bold text-xl">M</span>
              </div>
              <span class="text-2xl font-bold tracking-tight">MVN</span>
            </div>
            <p class="text-gray-400 mb-6 leading-relaxed">
              Integrando ESG, Compliance e Regulação para transformar o agronegócio e a indústria com excelência e sustentabilidade.
            </p>
            <div class="flex space-x-4">
              <!-- Social Icons (Placeholders) -->
              <a href="#" class="w-10 h-10 bg-white/10 flex items-center justify-center rounded-full hover:bg-mvn-blue transition-colors">
                <lucide-icon name="Linkedin" class="w-5 h-5"></lucide-icon>
              </a>
              <a href="#" class="w-10 h-10 bg-white/10 flex items-center justify-center rounded-full hover:bg-mvn-blue transition-colors">
                <lucide-icon name="Instagram" class="w-5 h-5"></lucide-icon>
              </a>
            </div>
          </div>

          <!-- Shortcuts -->
          <div>
            <h4 class="text-lg font-bold mb-6">Links Rápidos</h4>
            <ul class="space-y-4 text-gray-400">
              <li><a routerLink="/" class="hover:text-white transition-colors">Página Inicial</a></li>
              <li><a routerLink="/sobre" class="hover:text-white transition-colors">Sobre a MVN</a></li>
              <li><a routerLink="/servicos" class="hover:text-white transition-colors">Nossos Serviços</a></li>
              <li><a routerLink="/contato" class="hover:text-white transition-colors">Contato Comercial</a></li>
            </ul>
          </div>

          <!-- Services Info -->
          <div>
            <h4 class="text-lg font-bold mb-6">Serviços</h4>
            <ul class="space-y-4 text-gray-400">
              <li><a routerLink="/servicos" class="hover:text-white transition-colors">Consultoria Ambiental</a></li>
              <li><a routerLink="/servicos" class="hover:text-white transition-colors">Compliance ESG</a></li>
              <li><a routerLink="/servicos" class="hover:text-white transition-colors">Saúde e Segurança (SST)</a></li>
              <li><a routerLink="/servicos" class="hover:text-white transition-colors">Gestão Agro</a></li>
            </ul>
          </div>

          <!-- Contact Info -->
          <div>
            <h4 class="text-lg font-bold mb-6">Fale Conosco</h4>
            <ul class="space-y-4 text-gray-400">
              <li class="flex items-start space-x-3">
                <lucide-icon name="Mail" class="w-5 h-5 text-mvn-blue mt-1"></lucide-icon>
                <span>contato@mvnconsultoria.com.br</span>
              </li>
              <li class="flex items-start space-x-3">
                <lucide-icon name="Phone" class="w-5 h-5 text-mvn-blue mt-1"></lucide-icon>
                <span>+55 (11) 99999-9999</span>
              </li>
              <li class="flex items-start space-x-3">
                <lucide-icon name="MapPin" class="w-5 h-5 text-mvn-blue mt-1"></lucide-icon>
                <span>São Paulo, SP - Edifício Corporate, 1500</span>
              </li>
            </ul>
          </div>
        </div>

        <div class="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© 2026 MVN Consultoria & Engenharia. Todos os direitos reservados.</p>
          <div class="flex space-x-6 mt-4 md:mt-0">
            <a href="#" class="hover:text-white transition-colors">Política de Privacidade</a>
            <a href="#" class="hover:text-white transition-colors">Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  `
})
export class Footer {}
