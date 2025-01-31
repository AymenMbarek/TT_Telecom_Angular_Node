import {Entity, model, property} from '@loopback/repository';

@model()
export class User extends Entity {
  @property({
    type: 'number',
    id: true,
    generated: true,
  })
  id?: number;

  @property({
    type: 'string',
    required: true,
    unique: true
  })
  email: string;

  @property({
    type: 'string',
    required: true,
  })
  password: string;

  // ✅ Ajout des champs manquants
  @property({
    type: 'string',
    required: false, // Pas obligatoire
  })
  username?: string;

  @property({
    type: 'string',
    required: false, // Pas obligatoire
  })
  phone?: string;

  @property({
    type: 'string',
    required: false, // Pas obligatoire
  })
  address?: string;
}

// ✅ Ajoute ceci pour éviter l'erreur
export interface UserRelations { }

export type UserWithRelations = User & UserRelations;
