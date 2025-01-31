import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {AcceuiComponent} from './acceui/acceui.component';
import {CompteComponent} from './compte/compte.component';
import {OffreComponent} from './offre/offre.component';
import {FactureComponent} from './facture/facture.component';
import {InternetComponent} from './internet/internet.component';
import {LoginComponent} from './login/login.component';
import {RegisterComponent} from './components/register/register.component'; // ✅ Vérifie bien ce chemin



// 🔥 Ajout d'un AuthGuard pour protéger les routes après connexion
import {AuthGuard} from './guards/auth.guard';

const routes: Routes = [
  {path: '', redirectTo: 'login', pathMatch: 'full'}, // Page par défaut → login
  {path: 'login', component: LoginComponent}, // ✅ Route publique
  {path: 'register', component: RegisterComponent}, // ✅ Ajout de la route d'inscription

  // 🔥 Routes protégées (nécessitent d'être connecté)
  {path: 'acceuil', component: AcceuiComponent, canActivate: [AuthGuard]},
  {path: 'compte', component: CompteComponent, canActivate: [AuthGuard]},
  {path: 'offre', component: OffreComponent, canActivate: [AuthGuard]},
  {path: 'facture', component: FactureComponent, canActivate: [AuthGuard]},
  {path: 'internet', component: InternetComponent, canActivate: [AuthGuard]},

  {path: '**', redirectTo: 'login'}, // ✅ Redirection pour les routes non trouvées
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule { }
