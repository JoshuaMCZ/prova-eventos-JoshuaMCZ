/*
  Warnings:

  - You are about to drop the column `nomeLocal` on the `eventos` table. All the data in the column will be lost.
  - Added the required column `localId` to the `eventos` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_eventos" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "titulo" TEXT NOT NULL,
    "data" TEXT NOT NULL,
    "vagas" INTEGER NOT NULL,
    "localId" INTEGER NOT NULL,
    CONSTRAINT "eventos_localId_fkey" FOREIGN KEY ("localId") REFERENCES "locais" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_eventos" ("data", "id", "titulo", "vagas") SELECT "data", "id", "titulo", "vagas" FROM "eventos";
DROP TABLE "eventos";
ALTER TABLE "new_eventos" RENAME TO "eventos";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
