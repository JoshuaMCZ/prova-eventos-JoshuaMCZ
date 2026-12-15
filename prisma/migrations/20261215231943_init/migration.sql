-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_eventos" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "titulo" TEXT NOT NULL,
    "data" TEXT NOT NULL,
    "vagas" INTEGER NOT NULL,
    "nomeLocal" TEXT NOT NULL,
    CONSTRAINT "eventos_nomeLocal_fkey" FOREIGN KEY ("nomeLocal") REFERENCES "locais" ("nome") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_eventos" ("data", "id", "nomeLocal", "titulo", "vagas") SELECT "data", "id", "nomeLocal", "titulo", "vagas" FROM "eventos";
DROP TABLE "eventos";
ALTER TABLE "new_eventos" RENAME TO "eventos";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
