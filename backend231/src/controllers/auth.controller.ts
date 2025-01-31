import {inject} from '@loopback/core';
import {DataObject, repository} from '@loopback/repository';
import {get, HttpErrors, post, put, Request, requestBody, RestBindings} from '@loopback/rest';
import {compare, hash} from 'bcryptjs';
import {sign, verify} from 'jsonwebtoken';
import {User} from '../models/user.model';
import {UserRepository} from '../repositories';

export class AuthController {
  constructor(
    @repository(UserRepository)
    public userRepo: UserRepository
  ) { }

  // 📌 Inscription (Register)
  @post('/register')
  async register(
    @requestBody() newUser: {email: string; password: string}
  ) {
    const existingUser = await this.userRepo.findOne({where: {email: newUser.email}});
    if (existingUser) {
      throw new HttpErrors.Conflict('Cet email est déjà utilisé.');
    }

    const hashedPassword = await hash(newUser.password, 10);
    return this.userRepo.create({...newUser, password: hashedPassword});
  }

  // 📌 Connexion (Login)
  @post('/login')
  async login(
    @requestBody() credentials: {email: string; password: string}
  ) {
    const user = await this.userRepo.findOne({where: {email: credentials.email}});
    if (!user) throw new HttpErrors.Unauthorized('Utilisateur non trouvé');

    const passwordMatch = await compare(credentials.password, user.password);
    if (!passwordMatch) throw new HttpErrors.Unauthorized('Mot de passe incorrect');

    const token = sign({id: user.id}, 'SECRET_KEY', {expiresIn: '1h'});

    return {token, message: 'Connexion réussie'};
  }

  // 📌 Récupérer les informations de l'utilisateur connecté
  @get('/me')
  async getUser(@inject(RestBindings.Http.REQUEST) request: Request) {
    try {
      const authHeader = request.headers.authorization;
      if (!authHeader) throw new HttpErrors.Unauthorized('Token non fourni');

      const token = authHeader.replace('Bearer ', '');
      const decoded: any = verify(token, 'SECRET_KEY');

      const user = await this.userRepo.findById(decoded.id);
      if (!user) throw new HttpErrors.NotFound('Utilisateur introuvable');

      return user;
    } catch (error) {
      throw new HttpErrors.Unauthorized('Token invalide');
    }
  }

  // 📌 Modifier les informations de l'utilisateur
  // 📌 Modifier les informations de l'utilisateur
  @put('/update')
  async updateUser(
    @inject(RestBindings.Http.REQUEST) request: Request,
    @requestBody() updateData: Partial<User>
  ) {
    try {
      const authHeader = request.headers.authorization;
      if (!authHeader) throw new HttpErrors.Unauthorized('Token non fourni');

      const token = authHeader.replace('Bearer ', '');
      const decoded: any = verify(token, 'SECRET_KEY');

      if (!decoded.id) throw new HttpErrors.Unauthorized('Token invalide');

      console.log('🔍 Données reçues pour mise à jour:', updateData);

      const userExists = await this.userRepo.exists(decoded.id);
      if (!userExists) throw new HttpErrors.NotFound('Utilisateur introuvable');

      // 🔥 Filtrer les valeurs nulles/vides
      const filteredData = Object.fromEntries(
        Object.entries(updateData).filter(([_, v]) => v !== undefined && v !== null && v !== '')
      );

      console.log('✅ Données filtrées avant mise à jour:', filteredData);

      // 🚨 Vérifier si l'objet de mise à jour est vide
      if (Object.keys(filteredData).length === 0) {
        throw new HttpErrors.BadRequest('Aucune donnée valide à mettre à jour');
      }

      // Appliquer la mise à jour
      await this.userRepo.updateById(decoded.id, filteredData as DataObject<User>);

      // Vérifier après mise à jour
      const updatedUser = await this.userRepo.findById(decoded.id);
      console.log('🔄 Utilisateur après mise à jour:', updatedUser);

      return {message: 'Informations mises à jour avec succès'};
    } catch (error) {
      console.error('❌ Erreur lors de la mise à jour:', error);
      throw new HttpErrors.BadRequest('Erreur lors de la mise à jour');
    }
  }





  // 📌 Changer le mot de passe
  @post('/change-password')
  async changePassword(
    @inject(RestBindings.Http.REQUEST) request: Request,
    @requestBody() passwordData: {oldPassword: string; newPassword: string}
  ) {
    try {
      const authHeader = request.headers.authorization;
      if (!authHeader) throw new HttpErrors.Unauthorized('Token non fourni');

      const token = authHeader.replace('Bearer ', '');
      const decoded: any = verify(token, 'SECRET_KEY');

      if (!decoded.id) throw new HttpErrors.Unauthorized('Token invalide');

      const user = await this.userRepo.findById(decoded.id);

      const passwordMatch = await compare(passwordData.oldPassword, user.password);
      if (!passwordMatch) throw new HttpErrors.Unauthorized('Ancien mot de passe incorrect');

      const hashedPassword = await hash(passwordData.newPassword, 10);
      await this.userRepo.updateById(user.id, {password: hashedPassword});

      return {message: 'Mot de passe mis à jour avec succès'};
    } catch (error) {
      throw new HttpErrors.Unauthorized('Token invalide');
    }
  }


}
