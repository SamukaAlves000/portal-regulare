import {Component} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators} from '@angular/forms';
import {LucideAngularModule} from 'lucide-angular';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, LucideAngularModule],
  template: `
    <!-- Page Header -->
    <section class="pt-32 pb-16 bg-white relative overflow-hidden">
      <div class="container mx-auto px-6 text-center">
        <h1 class="text-4xl lg:text-7xl font-extrabold text-mvn-dark mb-6">Contate-nos</h1>
        <p class="text-xl text-mvn-text max-w-2xl mx-auto">
          Pronto para elevar o patamar da sua empresa? Nossa equipe está à disposição para ouvir seus desafios.
        </p>
      </div>
    </section>

    <section class="py-24 bg-mvn-light">
      <div class="container mx-auto px-6">
        <div class="flex flex-col lg:flex-row gap-16">
          <!-- Contact Info Cards -->
          <div class="lg:w-1/3 flex flex-col gap-6">
            <div class="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
               <div class="flex items-center space-x-4 mb-6">
                 <div class="w-12 h-12 bg-mvn-blue/10 rounded-xl flex items-center justify-center">
                   <lucide-icon name="Phone" class="w-6 h-6 text-mvn-blue"></lucide-icon>
                 </div>
                 <h4 class="text-xl font-bold text-mvn-dark">Central de Vendas</h4>
               </div>
               <p class="text-mvn-text text-lg font-semibold">+55 (11) 99999-9999</p>
               <p class="text-gray-400 text-sm mt-2">Disponível em horário comercial via WhatsApp.</p>
            </div>

            <div class="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
               <div class="flex items-center space-x-4 mb-6">
                 <div class="w-12 h-12 bg-mvn-red/10 rounded-xl flex items-center justify-center">
                   <lucide-icon name="Mail" class="w-6 h-6 text-mvn-red"></lucide-icon>
                 </div>
                 <h4 class="text-xl font-bold text-mvn-dark">E-mail Corporativo</h4>
               </div>
               <p class="text-mvn-text text-lg font-semibold">contato@mvnconsultoria.com.br</p>
               <p class="text-gray-400 text-sm mt-2">Retornamos em até 24 horas úteis.</p>
            </div>

            <div class="bg-mvn-dark p-8 rounded-3xl shadow-xl text-white">
               <div class="flex items-center space-x-4 mb-6">
                 <div class="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                   <lucide-icon name="MapPin" class="w-6 h-6 text-white"></lucide-icon>
                 </div>
                 <h4 class="text-xl font-bold">Localização</h4>
               </div>
               <p class="text-gray-300">Av. Brigadeiro Faria Lima, 1500, Sala 204 <br> Jardim Paulistano, São Paulo - SP</p>
               <div class="mt-6 flex space-x-4">
                  <a href="#" class="text-mvn-blue hover:text-white transition-colors underline font-bold">Ver no Google Maps</a>
               </div>
            </div>
          </div>

          <!-- Contact Form -->
          <div class="lg:w-2/3 bg-white p-6 sm:p-10 lg:p-16 rounded-3xl sm:rounded-[3rem] shadow-2xl relative">
            <div *ngIf="submitted" class="absolute inset-0 bg-white/95 backdrop-blur-sm z-50 rounded-3xl sm:rounded-[3rem] flex flex-col items-center justify-center text-center p-6 sm:p-12">
               <div class="w-16 h-16 sm:w-20 sm:h-20 bg-mvn-green rounded-full flex items-center justify-center mb-8">
                 <lucide-icon name="CheckCircle2" class="w-10 h-10 sm:w-12 sm:h-12 text-white"></lucide-icon>
               </div>
               <h3 class="text-2xl sm:text-3xl font-extrabold text-mvn-dark mb-4">Mensagem Enviada!</h3>
               <p class="text-base sm:text-lg text-mvn-text mb-10">Obrigado pelo seu interesse. Nossa equipe comercial entrará em contato em breve.</p>
               <button (click)="resetForm()" class="w-full sm:w-auto bg-mvn-blue text-white px-8 py-3.5 rounded-xl font-bold shadow-lg shadow-mvn-blue/20">Enviar outra mensagem</button>
            </div>

            <h2 class="text-2xl sm:text-3xl font-extrabold text-mvn-dark mb-8 sm:mb-10">Agende seu Diagnóstico</h2>
            <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="flex flex-col gap-5 sm:gap-6">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                <div class="flex flex-col gap-2">
                  <label class="text-[10px] sm:text-xs font-bold text-mvn-dark uppercase tracking-widest pl-1">Nome Completo</label>
                  <input 
                    type="text" 
                    formControlName="name"
                    placeholder="Seu nome"
                    [ngClass]="{'ring-2 ring-mvn-red/50': contactForm.get('name')?.invalid && contactForm.get('name')?.touched}"
                    class="bg-mvn-light border-none rounded-2xl py-3 px-4 sm:p-4 text-sm sm:text-base focus:ring-2 focus:ring-mvn-blue transition-all outline-none"
                  >
                </div>
                <div class="flex flex-col gap-2">
                  <label class="text-[10px] sm:text-xs font-bold text-mvn-dark uppercase tracking-widest pl-1">Empresa</label>
                  <input 
                    type="text" 
                    formControlName="company"
                    placeholder="Nome da sua empresa"
                    [ngClass]="{'ring-2 ring-mvn-red/50': contactForm.get('company')?.invalid && contactForm.get('company')?.touched}"
                    class="bg-mvn-light border-none rounded-2xl py-3 px-4 sm:p-4 text-sm sm:text-base focus:ring-2 focus:ring-mvn-blue transition-all outline-none"
                  >
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                <div class="flex flex-col gap-2">
                  <label class="text-[10px] sm:text-xs font-bold text-mvn-dark uppercase tracking-widest pl-1">Telfone / WhatsApp</label>
                  <input 
                    type="tel" 
                    formControlName="phone"
                    placeholder="(00) 00000-0000"
                    [ngClass]="{'ring-2 ring-mvn-red/50': contactForm.get('phone')?.invalid && contactForm.get('phone')?.touched}"
                    class="bg-mvn-light border-none rounded-2xl py-3 px-4 sm:p-4 text-sm sm:text-base focus:ring-2 focus:ring-mvn-blue transition-all outline-none"
                  >
                </div>
                <div class="flex flex-col gap-2">
                  <label class="text-[10px] sm:text-xs font-bold text-mvn-dark uppercase tracking-widest pl-1">E-mail Corporativo</label>
                  <input 
                    type="email" 
                    formControlName="email"
                    placeholder="exemplo@empresa.com"
                    [ngClass]="{'ring-2 ring-mvn-red/50': contactForm.get('email')?.invalid && contactForm.get('email')?.touched}"
                    class="bg-mvn-light border-none rounded-2xl py-3 px-4 sm:p-4 text-sm sm:text-base focus:ring-2 focus:ring-mvn-blue transition-all outline-none"
                  >
                </div>
              </div>

              <div class="flex flex-col gap-2">
                <label class="text-[10px] sm:text-xs font-bold text-mvn-dark uppercase tracking-widest pl-1">Mensagem ou Desafio</label>
                <textarea 
                  rows="4" 
                  formControlName="message"
                  placeholder="Como podemos ajudar sua empresa hoje?"
                  [ngClass]="{'ring-2 ring-mvn-red/50': contactForm.get('message')?.invalid && contactForm.get('message')?.touched}"
                  class="bg-mvn-light border-none rounded-2xl py-3 px-4 sm:p-4 text-sm sm:text-base focus:ring-2 focus:ring-mvn-blue transition-all outline-none resize-none"
                ></textarea>
              </div>

              <button 
                type="submit" 
                [disabled]="contactForm.invalid"
                class="bg-mvn-blue text-white px-6 sm:px-10 py-4 sm:py-5 rounded-2xl font-bold text-lg sm:text-xl hover:bg-mvn-dark transition-all flex items-center justify-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed group shadow-xl shadow-mvn-blue/20 mt-2 sm:mt-4"
              >
                <span>Enviar Solicitação</span>
                <lucide-icon name="Send" class="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"></lucide-icon>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>

    <!-- Floating WhatsApp -->
    <a href="https://wa.me/5511999999999" target="_blank" class="fixed bottom-10 right-10 z-[100] bg-mvn-green p-5 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center animate-bounce">
       <lucide-icon name="MessageCircle" class="w-8 h-8 text-white"></lucide-icon>
    </a>
  `
})
export class Contact {
  contactForm: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required]],
      company: ['', [Validators.required]],
      phone: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  onSubmit() {
    if (this.contactForm.valid) {
      console.log('Form Submitted', this.contactForm.value);
      this.submitted = true;
    }
  }

  resetForm() {
    this.contactForm.reset();
    this.submitted = false;
  }
}
