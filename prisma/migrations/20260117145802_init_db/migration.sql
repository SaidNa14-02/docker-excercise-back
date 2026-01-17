-- CreateTable
CREATE TABLE "Paciente" (
    "id" SERIAL NOT NULL,
    "nombres" TEXT NOT NULL,
    "apellidos" TEXT,
    "edad" TEXT NOT NULL,
    "sexo" TEXT NOT NULL,
    "diagnostica" TEXT,

    CONSTRAINT "Paciente_pkey" PRIMARY KEY ("id")
);
