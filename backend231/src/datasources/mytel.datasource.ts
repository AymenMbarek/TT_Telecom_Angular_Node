import {inject, lifeCycleObserver, LifeCycleObserver} from '@loopback/core';
import {juggler} from '@loopback/repository';
import dotenv from 'dotenv';

dotenv.config();

const config = {
  name: 'mytel', // ✅ Ce nom doit correspondre à ce qui est injecté dans `EFacturesRepository`
  connector: 'mysql',
  url: process.env.DATABASE_URL || '',
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'mytel',
};

@lifeCycleObserver('datasource')
export class MytelDataSource extends juggler.DataSource implements LifeCycleObserver {
  static dataSourceName = 'mytel'; // ✅ Vérifie bien ce nom ici

  constructor(
    @inject('datasources.config.mytel', {optional: true})
    dsConfig: object = config,
  ) {
    super(dsConfig);
  }
}
