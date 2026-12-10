/*
  Warnings:

  - You are about to drop the column `timeSent` on the `UserWord` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "UserInfo" DROP CONSTRAINT "UserInfo_userId_fkey";

-- DropIndex
DROP INDEX "User_id_key";

-- DropIndex
DROP INDEX "UserInfo_id_key";

-- DropIndex
DROP INDEX "UserWord_userId_nextReviewAt_idx";

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "UserWord" DROP COLUMN "timeSent",
ADD COLUMN     "timesSent" INTEGER NOT NULL DEFAULT 0;

-- CreateIndex
CREATE INDEX "UserWord_userId_nextReviewAt_known_idx" ON "UserWord"("userId", "nextReviewAt", "known");

-- AddForeignKey
ALTER TABLE "UserInfo" ADD CONSTRAINT "UserInfo_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserWord" ADD CONSTRAINT "UserWord_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
