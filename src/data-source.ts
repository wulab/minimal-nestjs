import { DataSource } from 'typeorm';
import * as path from 'path';

// Avoid relying on `__dirname` which can be undefined when TypeORM CLI loads
// the data-source under some runtimes. Use process.cwd() so the CLI finds the
// correct paths for entities and migrations regardless of module loader.
const baseDir = process.cwd();

const AppDataSource = new DataSource({
  type: 'sqlite',
  // store the sqlite database in ./db/database.sqlite so students can inspect it
  database: path.join(baseDir, 'db', 'database.sqlite'),
  synchronize: false, // prefer explicit migrations for teaching
  logging: false,
  entities: [path.join(baseDir, 'src', 'entities', '*{.ts,.js}')],
  migrations: [path.join(baseDir, 'src', 'migrations', '*{.ts,.js}')],
});

export default AppDataSource;
