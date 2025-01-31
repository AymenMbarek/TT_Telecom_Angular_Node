import {Component, OnInit} from '@angular/core';
import {AuthService} from '../services/auth.service';

@Component({
  selector: 'app-compte',
  templateUrl: './compte.component.html',
  styleUrls: ['./compte.component.css']
})
export class CompteComponent implements OnInit {
  username: string = '';
  email: string = '';
  phone: string = '';
  address: string = '';

  oldPassword: string = '';
  newPassword: string = '';
  confirmPassword: string = '';

  showPasswordModal: boolean = false; // ✅ Ajout pour afficher la fenêtre modale

  constructor(private authService: AuthService) { }

  ngOnInit() {
    this.loadUserData();
  }

  // 📌 Charger les informations du compte connecté
  loadUserData() {
    this.authService.getUserData().subscribe(
      (user) => {
        this.username = user.username || '';
        this.email = user.email || '';
        this.phone = user.phone || '';
        this.address = user.address || '';
      },
      (error) => {
        console.error('Erreur lors du chargement des données du compte', error);
      }
    );
  }

  // 📌 Mettre à jour les informations personnelles
  updateInfo() {
    const updatedUser = {
      username: this.username,
      phone: this.phone,
      address: this.address
    };
  
    console.log('📤 Données envoyées au backend:', updatedUser); // ✅ Vérification
  
    this.authService.updateUserData(updatedUser).subscribe(
      () => {
        alert('Informations mises à jour avec succès');
        this.loadUserData(); // Recharge les données après mise à jour
      },
      (error) => {
        console.error('❌ Erreur lors de la mise à jour:', error);
        alert('Erreur lors de la mise à jour');
      }
    );
  }
  

  // 📌 Ouvrir la fenêtre de changement de mot de passe
  openPasswordModal() {
    this.showPasswordModal = true;
  }

  // 📌 Fermer la fenêtre de changement de mot de passe
  closePasswordModal() {
    this.showPasswordModal = false;
  }

  // 📌 Changer le mot de passe
  changePassword() {
    if (this.newPassword !== this.confirmPassword) {
      alert('Les nouveaux mots de passe ne correspondent pas');
      return;
    }

    this.authService.changePassword(this.oldPassword, this.newPassword).subscribe(
      () => {
        alert('Mot de passe changé avec succès');
        this.closePasswordModal(); // ✅ Fermer la modale après changement de mot de passe
      },
      () => alert('Erreur lors du changement de mot de passe')
    );
  }
}
