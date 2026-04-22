import {ApplicationConfig, provideZoneChangeDetection, importProvidersFrom} from '@angular/core';
import {provideRouter} from '@angular/router';
import {provideAnimations} from '@angular/platform-browser/animations';
import {routes} from './app.routes';
import {
  LucideAngularModule,
  Menu,
  X,
  Linkedin,
  Instagram,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  Users,
  Target,
  ShieldCheck,
  Zap,
  Leaf,
  BarChart3,
  LineChart,
  Stethoscope,
  Gavel,
  FileCheck,
  Wheat,
  Clock,
  Send,
  Building
} from 'lucide-angular';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({eventCoalescing: true}),
    provideRouter(routes),
    provideAnimations(),
    importProvidersFrom(
      LucideAngularModule.pick({
        Menu,
        X,
        Linkedin,
        Instagram,
        Mail,
        Phone,
        MapPin,
        MessageCircle,
        ArrowRight,
        CheckCircle2,
        Users,
        Target,
        ShieldCheck,
        Zap,
        Leaf,
        BarChart3,
        LineChart,
        Stethoscope,
        Gavel,
        FileCheck,
        Wheat,
        Clock,
        Send,
        Building
      })
    )
  ],
};
