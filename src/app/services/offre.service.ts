import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OffreService {
  private apiUrl = 'http://localhost:3000/api/offres'; // Assure-toi que c'est la bonne URL

  constructor(private http: HttpClient) {}

  // Méthode pour ajouter une offre
  ajouterOffre(offre: any): Observable<any> {
    console.log("🔗 Envoi de la requête avec:", offre);

    // Récupérer le token depuis le localStorage ou sessionStorage
    const token = localStorage.getItem('token'); // Par exemple, 'token' peut être stocké lors de la connexion

    // Si le token est présent, l'ajouter à l'en-tête de la requête
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`  // Ajoute le token dans les en-têtes de la requête
    });

    // Effectuer la requête POST avec le token
    return this.http.post(`${this.apiUrl}/ajouter`, offre, { headers });
  }

  // Méthode pour récupérer toutes les offres
  getOffres(): Observable<any> {
    return this.http.get(`${this.apiUrl}`);
  }
}
