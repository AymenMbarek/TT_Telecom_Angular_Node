import {Entity, model, property} from '@loopback/repository';

@model()
export class Mesachats extends Entity {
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
  nom: string;

  @property({
    type: 'number',
    required: true,
  })
  prix: number;

  @property({
    type: 'date',
    required: true,
  })
  date_ajout: string;


  constructor(data?: Partial<Mesachats>) {
    super(data);
  }
}

export interface MesachatsRelations {
  // describe navigational properties here
}

export type MesachatsWithRelations = Mesachats & MesachatsRelations;
