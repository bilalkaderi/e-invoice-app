/*
  Warnings:

  - Made the column `buyerReference` on table `Customer` required. This step will fail if there are existing NULL values in that column.
  - Made the column `email` on table `Customer` required. This step will fail if there are existing NULL values in that column.
  - Made the column `postalCode` on table `Customer` required. This step will fail if there are existing NULL values in that column.
  - Made the column `street` on table `Customer` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Customer" ALTER COLUMN "buyerReference" SET NOT NULL,
ALTER COLUMN "email" SET NOT NULL,
ALTER COLUMN "postalCode" SET NOT NULL,
ALTER COLUMN "street" SET NOT NULL;
