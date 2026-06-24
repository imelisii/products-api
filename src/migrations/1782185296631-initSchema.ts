import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1782185296631 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE productos (
            id int NOT NULL AUTO_INCREMENT,
            nombre varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
            descripcion text COLLATE utf8mb4_unicode_ci NOT NULL,
            precio decimal(10, 2) NOT NULL,
            created_at timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
            updated_at timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
            active tinyint NOT NULL DEFAULT '1',
            PRIMARY KEY (id)
        ) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;`)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "productos";`)
    }

}
