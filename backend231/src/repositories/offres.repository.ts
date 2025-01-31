import {inject} from '@loopback/core';
import {DefaultCrudRepository} from '@loopback/repository';

import {MytelDataSource} from '../datasources';
import {Offres} from '../models/offres.model';

export class OffresRepository extends DefaultCrudRepository<
  Offres,
  typeof Offres.prototype.id
> {
  constructor(@inject('datasources.mytel') dataSource: MytelDataSource) {
    super(Offres, dataSource);
  }

}
