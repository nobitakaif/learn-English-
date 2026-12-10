/*
  Warnings:

  - You are about to drop the `Roadmap` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "ROADMAP_LEVEL" AS ENUM ('beginner', 'medium', 'advance');

-- DropForeignKey
ALTER TABLE "Roadmap" DROP CONSTRAINT "Roadmap_userId_fkey";

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "roadmap" "ROADMAP_LEVEL";

-- DropTable
DROP TABLE "Roadmap";

-- CreateTable
CREATE TABLE "PreDefinedRoadmap" (
    "id" TEXT NOT NULL,
    "beginner" JSONB NOT NULL,
    "medium" JSONB NOT NULL,
    "advance" JSONB NOT NULL,

    CONSTRAINT "PreDefinedRoadmap_pkey" PRIMARY KEY ("id")
);
