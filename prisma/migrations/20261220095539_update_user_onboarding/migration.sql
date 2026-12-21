/*
  Warnings:

  - You are about to drop the column `profileComplete` on the `User` table. All the data in the column will be lost.
  - Made the column `name` on table `User` required. This step will fail if there are existing NULL values in that column.
  - Made the column `bio` on table `User` required. This step will fail if there are existing NULL values in that column.
  - Made the column `address` on table `User` required. This step will fail if there are existing NULL values in that column.
  - Made the column `nationality` on table `User` required. This step will fail if there are existing NULL values in that column.
  - Made the column `role` on table `User` required. This step will fail if there are existing NULL values in that column.
  - Made the column `status` on table `User` required. This step will fail if there are existing NULL values in that column.
  - Made the column `experience` on table `User` required. This step will fail if there are existing NULL values in that column.
  - Made the column `about` on table `User` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "User" DROP COLUMN "profileComplete",
ALTER COLUMN "name" SET NOT NULL,
ALTER COLUMN "bio" SET NOT NULL,
ALTER COLUMN "address" SET NOT NULL,
ALTER COLUMN "nationality" SET NOT NULL,
ALTER COLUMN "role" SET NOT NULL,
ALTER COLUMN "status" SET NOT NULL,
ALTER COLUMN "experience" SET NOT NULL,
ALTER COLUMN "about" SET NOT NULL,
ALTER COLUMN "skills" DROP DEFAULT;
