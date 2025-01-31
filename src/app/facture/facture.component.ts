import { Component, OnInit } from '@angular/core';
import { FactureService } from './facture.service';
import { Observable } from 'rxjs';

interface Facture {
  id: number;
  status: string;
  montant: number;
  date_facture: string;
  numero_facture: string;
  date_creation: string[];
  services?: string[];
}

@Component({
  selector: 'app-facture',
  templateUrl: './facture.component.html',
  styleUrls: ['./facture.component.css'],
})
export class FactureComponent implements OnInit {
  statusFilter: string = ''; // Filtre pour le statut
  factures: Facture[] = []; // Liste des factures
  paginatedFactures: Facture[] = []; // Factures pour la pagination
  selectedFacture: Facture | null = null; // Facture sélectionnée
  currentPage: number = 1; // Page actuelle
  totalPages: number = 1; // Total de pages
  itemsPerPage: number = 10; // Nombre de factures par page
  errorMessage: string = ''; // Message d'erreur

  constructor(private factureService: FactureService) {}

  ngOnInit(): void {
    this.loadFactures(); // Charger les factures au démarrage
  }

  loadFactures(): void {
    this.factureService.getFactures().subscribe({
      next: (data: Facture[]) => {
        this.factures = data;
        this.updatePagination();
      },
      error: (err: any) => {
        this.errorMessage = `Erreur lors du chargement des factures : ${err.message}`;
        console.error(this.errorMessage);
      },
    });
  }

  updatePagination(): void {
    this.totalPages = Math.ceil(this.factures.length / this.itemsPerPage);
    this.updatePaginatedFactures();
  }

  updatePaginatedFactures(): void {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    this.paginatedFactures = this.factures.slice(startIndex, endIndex);
  }

  filterFactures(): void {
    const filteredFactures = this.statusFilter
      ? this.factures.filter(f => f.status === this.statusFilter)
      : this.factures;

    this.totalPages = Math.ceil(filteredFactures.length / this.itemsPerPage);
    this.currentPage = 1;
    this.paginatedFactures = filteredFactures.slice(0, this.itemsPerPage);
  }

  deleteFacture(id: number): void {
    if (!id || id <= 0) {
      alert('ID de facture invalide.');
      return;
    }

    this.factureService.deleteFacture(id).subscribe({
      next: () => {
        this.loadFactures();
        alert('Facture supprimée avec succès.');
      },
      error: (err: any) => {
        alert(`Erreur lors de la suppression de la facture : ${err.message}`);
      },
    });
  }

  editFacture(facture: Facture): void {
    this.selectedFacture = { ...facture }; // Cloner la facture pour éviter les modifications directes
  }

  cancelEdit(): void {
    this.selectedFacture = null;
  }

  updateFacture(facture: Facture): void {
    if (!facture || !facture.id) {
      alert('Données de facture invalides.');
      return;
    }

    this.factureService.updateFacture(facture.id, facture).subscribe({
      next: () => {
        this.selectedFacture = null;
        this.loadFactures();
        alert('Facture mise à jour avec succès.');
      },
      error: (err: any) => {
        alert(`Erreur lors de la mise à jour de la facture : ${err.message}`);
      },
    });
  }

  changePage(direction: 'next' | 'prev'): void {
    if (direction === 'next' && this.currentPage < this.totalPages) {
      this.currentPage++;
    } else if (direction === 'prev' && this.currentPage > 1) {
      this.currentPage--;
    }
    this.updatePaginatedFactures();
  }

  closeDetails(): void {
    this.selectedFacture = null;
  }
}
