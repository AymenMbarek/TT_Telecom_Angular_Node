import {inject} from '@loopback/core';
import {DefaultCrudRepository} from '@loopback/repository';
import {MytelDataSource} from '../datasources';
import {User} from '../models/user.model';


export class UserRepository extends DefaultCrudRepository<
  User,
  typeof User.prototype.id

> {
  constructor(
    @inject('datasources.mytel') dataSource: MytelDataSource,
  ) {
    super(User, dataSource);
  }
}
