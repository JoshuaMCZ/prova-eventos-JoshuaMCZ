-- CreateTable
CREATE TABLE "locais" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nome" TEXT NOT NULL,
    "cidade" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "eventos" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "titulo" TEXT NOT NULL,
    "data" DATETIME NOT NULL,
    "vagas" INTEGER NOT NULL,
    "nomeLocal" TEXT NOT NULL,
    CONSTRAINT "eventos_nomeLocal_fkey" FOREIGN KEY ("nomeLocal") REFERENCES "locais" ("nome") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "locais_nome_key" ON "locais"("nome");
