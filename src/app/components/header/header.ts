import {Component, HostListener} from '@angular/core';
import {CommonModule} from '@angular/common';
import {RouterLink, RouterLinkActive} from '@angular/router';
import {Menu, X} from 'lucide-angular';
import {LucideAngularModule} from 'lucide-angular';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, LucideAngularModule],
  template: `
    <header 
      class="fixed w-full z-50 transition-all duration-300"
      [ngClass]="{
        'bg-white/90 backdrop-blur-md shadow-md py-3': isScrolled,
        'bg-transparent py-5': !isScrolled
      }"
    >
      <div class="container mx-auto px-6 flex justify-between items-center text-mvn-dark">
        <!-- Logo -->
        <a routerLink="/" class="flex items-center space-x-2 group">
          <div class="w-10 h-10 bg-mvn-blue flex items-center justify-center rounded-lg group-hover:scale-110 transition-transform">
            <span class="text-white font-bold text-xl">M</span>
          </div>
          <div class="flex flex-col leading-tight">
            <span class="text-xl font-bold tracking-tight" [ngClass]="{'text-mvn-blue': !isScrolled && false}">MVN</span>
            <span class="text-[10px] font-medium uppercase tracking-[0.2em] opacity-80">Consultoria & Eng</span>
          </div>
        </a>

        <!-- Desktop Menu -->
        <nav class="hidden md:flex items-center space-x-8">
          <a routerLink="/" routerLinkActive="text-mvn-blue" [routerLinkActiveOptions]="{exact: true}" class="font-medium hover:text-mvn-blue transition-colors">Home</a>
          <a routerLink="/sobre" routerLinkActive="text-mvn-blue" class="font-medium hover:text-mvn-blue transition-colors">Sobre</a>
          <a routerLink="/servicos" routerLinkActive="text-mvn-blue" class="font-medium hover:text-mvn-blue transition-colors">Serviços</a>
          <a routerLink="/contato" class="bg-mvn-blue text-white px-6 py-2.5 rounded-full font-semibold hover:bg-mvn-dark transition-all transform hover:scale-105 shadow-lg shadow-mvn-blue/20">Fale Conosco</a>
        </nav>

        <!-- Mobile Menu Toggle -->
        <button (click)="toggleMenu()" class="md:hidden text-mvn-dark focus:outline-none">
          <lucide-icon [name]="isMenuOpen ? 'X' : 'Menu'"></lucide-icon>
        </button>
      </div>

      <!-- Mobile Menu Overlay -->
      <div 
        *ngIf="isMenuOpen" 
        class="absolute top-full left-0 w-full bg-white shadow-2xl md:hidden animate-in slide-in-from-top duration-300"
      >
        <div class="flex flex-col space-y-4 p-8">
          <a routerLink="/" (click)="closeMenu()" class="text-xl font-semibold border-b border-gray-100 pb-2">Home</a>
          <a routerLink="/sobre" (click)="closeMenu()" class="text-xl font-semibold border-b border-gray-100 pb-2">Sobre</a>
          <a routerLink="/servicos" (click)="closeMenu()" class="text-xl font-semibold border-b border-gray-100 pb-2">Serviços</a>
          <a routerLink="/contato" (click)="closeMenu()" class="bg-mvn-blue text-white px-6 py-4 rounded-xl font-bold text-center">Fale Conosco</a>
        </div>
      </div>
    </header>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class Header {
  isMenuOpen = false;
  isScrolled = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    this.isMenuOpen = false;
  }
}
