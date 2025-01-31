import {Entity, model, property} from '@loopback/repository';

@model()
export class Offres extends Entity {
  @property({
    type: 'number',
    id: true,
    generated: true,
  })
  id?: number;

  @property({
    type: 'string',
    required: true,
  })
  titre: string;

  @property({
    type: 'string',
    required: true,
  })
  description: string;

  @property({
    type: 'number',
    required: true,
  })
  prix: number;

  @property({
    type: 'boolean',
    required: true,
  })
  est_flash: boolean;

  @property({
    type: 'string',
    required: true,
  })
  duree_flash: string;

  @property({
    type: 'number',
    required: true,
  })
  userId: number;  // ✅ Ajout de la colonne userId

  constructor(data?: Partial<Offres>) {
    super(data);
  }
}

export interface OffresRelations {
  // describe navigational properties here
}

export type OffresWithRelations = Offres & OffresRelations;
