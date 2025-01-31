import {inject} from '@loopback/core';
import {Options, repository} from '@loopback/repository';
import {HttpErrors, Request, del, get, param, post, requestBody} from '@loopback/rest';
import {verify} from 'jsonwebtoken'; // Assurez-vous d'installer 'jsonwebtoken'
import {EFactures} from '../models/e-factures.model'; // Importer le modèle EFactures
import {Offres} from '../models/offres.model';
import {EFacturesRepository} from '../repositories/e-factures.repository'; // Importer le repository EFactures
import {OffresRepository} from '../repositories/offres.repository';

export class OffresController {
  constructor(
    @repository(OffresRepository)
    public offresRepo: OffresRepository,

    @repository(EFacturesRepository)  // Injection du repository EFactures
    public eFacturesRepo: EFacturesRepository
  ) { }

  // 📌 Route pour récupérer toutes les offres
  @get('/api/offres')
  async getAllOffres(): Promise<Offres[]> {
    return this.offresRepo.find();
  }

  // 📌 Route pour récupérer une offre par son ID
  @get('/api/offres/{id}')
  async getOffreById(@param.path.number('id') id: number): Promise<Offres> {
    const offre = await this.offresRepo.findById(id);
    if (!offre) {
      throw new HttpErrors.NotFound(`Offre avec ID ${id} non trouvée`);
    }
    return offre;
  }

  // 📌 Route pour ajouter une nouvelle offre et générer la facture
  @post('/api/offres/ajouter')
  async ajouterOffre(
    @requestBody() offreData: Omit<Offres, 'id'>,
    @inject('rest.http.request') request: Request
  ): Promise<Offres> {
    try {
      // Récupérer le token de l'en-tête Authorization
      const authHeader = request.headers.authorization;
      if (!authHeader) throw new HttpErrors.Unauthorized('Token non fourni');

      const token = authHeader.replace('Bearer ', '');
      const decoded: any = verify(token, 'SECRET_KEY');  // Remplacez par votre clé secrète

      // Vérifier si l'utilisateur est authentifié
      if (!decoded.id) throw new HttpErrors.Unauthorized('Token invalide');

      // Ajouter l'ID de l'utilisateur connecté à l'offre
      const offreAvecUser = {
        ...offreData,
        userId: decoded.id  // L'ID de l'utilisateur connecté
      };

      // Créer l'offre dans la base de données
      const offre = await this.offresRepo.create(offreAvecUser);

      // 📌 Créer la facture associée à l'offre
      const factureData: EFactures = {
        numero_facture: `FAC-${new Date().getTime()}`, // Générer un numéro unique de facture
        date_facture: new Date().toISOString(),
        montant: offre.prix, // Le montant de la facture est égal au prix de l'offre
        status: 'Unpaid', // Statut par défaut de la facture
        date_creation: new Date().toISOString(),
        userId: decoded.id,
        getId: function () {
          throw new Error('Function not implemented.');
        },
        getIdObject: function (): Object {
          throw new Error('Function not implemented.');
        },
        toJSON: function (): Object {
          throw new Error('Function not implemented.');
        },
        toObject: function (options?: Options): Object {
          throw new Error('Function not implemented.');
        }
      };

      // Créer la facture dans la base de données
      await this.eFacturesRepo.create(factureData);

      // Retourner l'offre ajoutée
      return offre;
    } catch (error) {
      throw new HttpErrors.Unauthorized('Erreur d\'authentification');
    }
  }

  // 📌 Route pour supprimer une offre
  @del('/api/offres/{id}')
  async supprimerOffre(@param.path.number('id') id: number): Promise<{message: string}> {
    await this.offresRepo.deleteById(id);
    return {message: `Offre avec ID ${id} supprimée`};
  }
}
