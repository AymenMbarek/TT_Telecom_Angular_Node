import {inject} from '@loopback/core';
import {DefaultCrudRepository} from '@loopback/repository';
import {MytelDataSource} from '../datasources';
import {EFactures, EFacturesRelations} from '../models';

export class EFacturesRepository extends DefaultCrudRepository<
  EFactures,
  typeof EFactures.prototype.id,
  EFacturesRelations
> {
  constructor(
    @inject('datasources.mytel') dataSource: MytelDataSource, // ✅ Vérifie bien ce nom
  ) {
    super(EFactures, dataSource);
  }
}
