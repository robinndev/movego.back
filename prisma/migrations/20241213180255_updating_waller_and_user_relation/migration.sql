/*
  Warnings:

  - You are about to drop the column `user_email` on the `user_company` table. All the data in the column will be lost.
  - You are about to drop the column `user_email` on the `user_wallet` table. All the data in the column will be lost.
  - You are about to drop the column `hash` on the `wallet` table. All the data in the column will be lost.
  - Added the required column `user_id` to the `user_company` table without a default value. This is not possible if the table is not empty.
  - Added the required column `user_id` to the `user_wallet` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `user_company` DROP FOREIGN KEY `user_company_user_email_fkey`;

-- DropForeignKey
ALTER TABLE `user_wallet` DROP FOREIGN KEY `user_wallet_user_email_fkey`;

-- DropIndex
DROP INDEX `wallet_hash_key` ON `wallet`;

-- AlterTable
ALTER TABLE `user_company` DROP COLUMN `user_email`,
    ADD COLUMN `user_id` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `user_wallet` DROP COLUMN `user_email`,
    ADD COLUMN `user_id` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `wallet` DROP COLUMN `hash`,
    MODIFY `balance` DOUBLE NOT NULL DEFAULT 0;

-- AddForeignKey
ALTER TABLE `user_company` ADD CONSTRAINT `user_company_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `profile`(`email`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `user_wallet` ADD CONSTRAINT `user_wallet_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `profile`(`email`) ON DELETE RESTRICT ON UPDATE CASCADE;
