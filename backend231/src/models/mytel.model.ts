import {Entity, model, property} from '@loopback/repository';

@model()
export class Mytel extends Entity {

  constructor(data?: Partial<Mytel>) {
    super(data);
  }
}

export interface MytelRelations {
  // describe navigational properties here
}

export type MytelWithRelations = Mytel & MytelRelations;
