import {inject} from '@loopback/core';
import {DefaultCrudRepository} from '@loopback/repository';
import {DecorationDsDataSource} from '../datasources';
import {Mesachats, MesachatsRelations} from '../models';

export class MesachatsRepository extends DefaultCrudRepository<
  Mesachats,
  typeof Mesachats.prototype.id,
  MesachatsRelations
> {
  constructor(
    @inject('datasources.decoration_ds') dataSource: DecorationDsDataSource,
  ) {
    super(Mesachats, dataSource);
  }
}
