/*
  Warnings:

  - You are about to drop the column `roadmap` on the `User` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "User" DROP COLUMN "roadmap";

-- AlterTable
ALTER TABLE "UserInfo" ADD COLUMN     "roadmap" "ROADMAP_LEVEL";
