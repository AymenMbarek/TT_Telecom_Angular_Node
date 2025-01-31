import {Component} from '@angular/core';
import {AuthService} from '../../services/auth.service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
})
export class RegisterComponent {
  email: string = '';
  password: string = '';

  constructor(private authService: AuthService, private router: Router) { }

  onRegister() {
    this.authService.register(this.email, this.password).subscribe(
      (response) => {
        alert('Inscription réussie ! Connectez-vous maintenant.');
        this.router.navigate(['/login']); // Redirige vers la connexion après inscription
      },
      (error) => {
        alert('Erreur lors de l’inscription');
      }
    );
  }
}
