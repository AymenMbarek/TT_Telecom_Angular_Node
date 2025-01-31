import { Component } from '@angular/core';
import { OffreService } from '../services/offre.service';

@Component({
  selector: 'app-offre',
  templateUrl: './offre.component.html',
  styleUrls: ['./offre.component.css']
})
export class OffreComponent {
  userId = 1; // À récupérer dynamiquement avec un AuthService

  constructor(private offreService: OffreService) {}

  offres = [
    { id: 1, nom: 'Offre 1', description: 'Description de l\'offre 1', prix: 30 },
    { id: 2, nom: 'Offre 2', description: 'Description de l\'offre 2', prix: 50 },
    { id: 3, nom: 'Offre 3', description: 'Description de l\'offre 3', prix: 70 }
  ];

  flashOffre = {
    nom: 'Flash Offer',
    description: 'Special limited-time offer!',
    prix: 25,
    dureeRestante: '2 hours'
  };

  panier: any[] = [];

  ajouterAuPanier(offre: any): void {
    const offreData = {
      titre: offre.nom, // ✅ Correction: "nom" devient "titre"
      description: offre.description,
      prix: offre.prix,
      est_flash: false, // ✅ Ajout d'une valeur par défaut
      duree_flash: 'N/A', // ✅ Valeur par défaut obligatoire
    };
  
    this.panier.push(offreData);
    this.offreService.ajouterOffre(offreData).subscribe(
      (response) => {
        console.log(`✅ ${offreData.titre} ajouté au panier et sauvegardé en DB.`, response);
      },
      (error) => {
        console.error('❌ Erreur lors de l\'ajout au panier:', error);
      }
    );
  }
  

  souscrireOffreFlash(): void {
    console.log('Flash offer souscrite!', this.flashOffre);
    alert(`Vous avez souscrit à ${this.flashOffre.nom} pour ${this.flashOffre.prix} TND`);
  }
}
