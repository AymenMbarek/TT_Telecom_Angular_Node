import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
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

@Injectable({
  providedIn: 'root',
})
export class FactureService {
  private apiUrl = 'http://localhost:3000'; // Adresse de l'API

  constructor(private http: HttpClient) {}

  // Récupérer les factures
  getFactures(): Observable<Facture[]> {
    return this.http.get<Facture[]>(`${this.apiUrl}/e_factures`);
  }

  // Supprimer une facture par son ID
  deleteFacture(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/e_factures/${id}`);
  }

  // Mettre à jour une facture par son ID
  updateFacture(id: number, facture: Facture): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/e_factures/${id}`, facture);
  }

  // Créer une nouvelle facture
  createFacture(facture: Facture): Observable<Facture> {
    return this.http.post<Facture>(`${this.apiUrl}/e_factures`, facture);
  }

  // Appliquer un filtre sur les factures par statut
  filterFactures(status: string): Observable<Facture[]> {
    return this.http.get<Facture[]>(`${this.apiUrl}/e_factures?status=${status}`);
  }
}
