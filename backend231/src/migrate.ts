import {Backend231Application} from './application';

export async function migrate(args: string[]) {
  const existingSchema = args.includes('--rebuild') ? 'drop' : 'alter';
  console.log('Migrating schemas (%s existing schema)', existingSchema);

  const app = new Backend231Application();
  await app.boot();

  // 🔥 Migrer tous les modèles associés à MytelDataSource
  await app.migrateSchema({
    existingSchema,
    models: ['EFactures'], // ✅ Vérifie bien le nom ici
  });

  console.log('Migration terminée !');
  process.exit(0);
}

migrate(process.argv).catch(err => {
  console.error('Cannot migrate database schema', err);
  process.exit(1);
});
