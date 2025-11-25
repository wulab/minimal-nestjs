import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateUsers1764080224561 implements MigrationInterface {
  name = 'CreateUsers1764080224561';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "users" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "name" varchar(100) NOT NULL, "email" varchar(200) NOT NULL, "createdAt" datetime NOT NULL DEFAULT (datetime('now')))`
    );
    await queryRunner.query(`CREATE UNIQUE INDEX "IDX_USERS_EMAIL" ON "users" ("email")`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX "IDX_USERS_EMAIL"`);
    await queryRunner.query(`DROP TABLE "users"`);
  }
}
