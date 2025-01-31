import {Entity, model, property} from '@loopback/repository';

@model()
export class EFactures extends Entity {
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
  numero_facture: string;

  @property({
    type: 'date',
    required: true,
  })
  date_facture: string;

  @property({
    type: 'number',
    required: true,
  })
  montant: number;

  @property({
    type: 'string',
    required: true,
  })
  status: string;

  @property({
    type: 'date',
    required: true,
  })
  date_creation: string;

  @property({
    type: 'number',
    required: true,  // Assurez-vous que le userId est toujours renseigné
  })
  userId: number;  // Lier la facture à un utilisateur (client)

  constructor(data?: Partial<EFactures>) {
    super(data);
  }
}

export interface EFacturesRelations {
  // Vous pouvez ajouter des relations ici si nécessaire (par exemple, pour naviguer vers l'utilisateur)
}

export type EFacturesWithRelations = EFactures & EFacturesRelations;
