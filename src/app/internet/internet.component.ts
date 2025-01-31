import { Component } from '@angular/core';

@Component({
  selector: 'app-internet',
  templateUrl: './internet.component.html',
  styleUrls: ['./internet.component.css']
})
export class InternetComponent {
  // Informations du forfait actuel
  currentPlan = {
    name: 'Forfait 10 Go',
    dataUsed: 3, // Données déjà utilisées en Go
    dataLimit: 10, // Limite de données en Go
    downloadSpeed: 30, // Vitesse de téléchargement en Mbps
    networkType: '4G' // Type de réseau (4G, 5G, etc.)
  };

  // Options disponibles pour l'utilisateur
  options = [
    { name: 'Data Illimitée', id: 1 },
    { name: 'Forfait 5 Go supplémentaires', id: 2 },
    { name: 'Offre spéciale Vidéo', id: 3 }
  ];

  // Méthode pour calculer le pourcentage d'utilisation des données
  getUsagePercentage(): number {
    return (this.currentPlan.dataUsed / this.currentPlan.dataLimit) * 100;
  }

  // Méthode pour activer une option
  activateOption(option: any) {
    switch (option.id) {
      case 1:
        this.activateUnlimitedData();
        break;
      case 2:
        this.addExtraData(5);
        break;
      case 3:
        this.activateVideoOffer();
        break;
      default:
        alert('Option inconnue');
    }
  }

  // Méthode pour activer l'option "Data Illimitée"
  activateUnlimitedData() {
    alert('L\'option Data Illimitée a été activée!');
  }

  // Méthode pour ajouter des données supplémentaires
  addExtraData(extraData: number) {
    this.currentPlan.dataUsed += extraData;
    alert(`Vous avez ajouté ${extraData} Go de données supplémentaires.`);
  }

  // Méthode pour activer l'offre spéciale Vidéo
  activateVideoOffer() {
    alert('L\'offre spéciale Vidéo a été activée! Profitez de la vidéo en haute qualité.');
  }
}
