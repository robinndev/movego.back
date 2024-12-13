/*
  Warnings:

  - You are about to drop the column `id_user` on the `user_company` table. All the data in the column will be lost.
  - You are about to drop the column `id_user` on the `user_wallet` table. All the data in the column will be lost.
  - Added the required column `user_email` to the `user_company` table without a default value. This is not possible if the table is not empty.
  - Added the required column `user_email` to the `user_wallet` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `user_company` DROP FOREIGN KEY `user_company_id_user_fkey`;

-- DropForeignKey
ALTER TABLE `user_wallet` DROP FOREIGN KEY `user_wallet_id_user_fkey`;

-- AlterTable
ALTER TABLE `user_company` DROP COLUMN `id_user`,
    ADD COLUMN `user_email` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `user_wallet` DROP COLUMN `id_user`,
    ADD COLUMN `user_email` VARCHAR(191) NOT NULL;

-- AddForeignKey
ALTER TABLE `user_company` ADD CONSTRAINT `user_company_user_email_fkey` FOREIGN KEY (`user_email`) REFERENCES `profile`(`email`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `user_wallet` ADD CONSTRAINT `user_wallet_user_email_fkey` FOREIGN KEY (`user_email`) REFERENCES `profile`(`email`) ON DELETE RESTRICT ON UPDATE CASCADE;
