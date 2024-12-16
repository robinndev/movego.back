/*
  Warnings:

  - You are about to drop the column `id_wallet` on the `wallet_transaction` table. All the data in the column will be lost.
  - You are about to drop the column `transaction_date` on the `wallet_transaction` table. All the data in the column will be lost.
  - You are about to drop the column `value_transaction` on the `wallet_transaction` table. All the data in the column will be lost.
  - You are about to drop the `wallet_log` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `amount` to the `wallet_transaction` table without a default value. This is not possible if the table is not empty.
  - Added the required column `operation` to the `wallet_transaction` table without a default value. This is not possible if the table is not empty.
  - Added the required column `type` to the `wallet_transaction` table without a default value. This is not possible if the table is not empty.
  - Added the required column `wallet_id` to the `wallet_transaction` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `wallet_log` DROP FOREIGN KEY `wallet_log_wallet_id_fkey`;

-- DropForeignKey
ALTER TABLE `wallet_transaction` DROP FOREIGN KEY `wallet_transaction_id_wallet_fkey`;

-- AlterTable
ALTER TABLE `wallet_transaction` DROP COLUMN `id_wallet`,
    DROP COLUMN `transaction_date`,
    DROP COLUMN `value_transaction`,
    ADD COLUMN `amount` DOUBLE NOT NULL,
    ADD COLUMN `details` VARCHAR(191) NULL,
    ADD COLUMN `operation` VARCHAR(191) NOT NULL,
    ADD COLUMN `timestamp` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `type` ENUM('TRANSFER', 'PAYMENT', 'RECEIPT', 'PURCHASE') NOT NULL,
    ADD COLUMN `wallet_id` VARCHAR(191) NOT NULL;

-- DropTable
DROP TABLE `wallet_log`;

-- AddForeignKey
ALTER TABLE `wallet_transaction` ADD CONSTRAINT `wallet_transaction_wallet_id_fkey` FOREIGN KEY (`wallet_id`) REFERENCES `wallet`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
