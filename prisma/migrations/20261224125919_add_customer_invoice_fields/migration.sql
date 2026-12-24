-- AlterTable
ALTER TABLE "Customer" ADD COLUMN     "buyerReference" TEXT,
ADD COLUMN     "countryCode" TEXT NOT NULL DEFAULT 'DE',
ADD COLUMN     "email" TEXT,
ADD COLUMN     "postalCode" TEXT,
ADD COLUMN     "street" TEXT;
