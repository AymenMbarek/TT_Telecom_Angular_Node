import {Component} from '@angular/core';
import {AuthService} from '../services/auth.service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  isLoading: boolean = false; // ✅ Ajout de la variable pour gérer le chargement
  rememberMe: boolean = false; // ✅ Ajout de la variable pour "Rester connecté"

  constructor(private authService: AuthService, private router: Router) { }

  onLogin() {
    this.isLoading = true; // ✅ Activation du chargement avant l'envoi
  
    this.authService.login(this.email, this.password).subscribe({
      next: (response: any) => {
        this.isLoading = false; // ✅ Désactiver le chargement après réponse
        alert(response.message);
        this.authService.saveToken(response.token);
        this.router.navigate(['/acceuil']);
      },
      error: (error: any) => {
        this.isLoading = false; // ✅ Désactiver le chargement après échec
        alert('Identifiants incorrects');
      }
    });
  }
  
}
