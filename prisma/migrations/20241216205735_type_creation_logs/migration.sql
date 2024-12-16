-- AlterTable
ALTER TABLE `wallet_transaction` MODIFY `type` ENUM('TRANSFER', 'PAYMENT', 'RECEIPT', 'PURCHASE', 'CREATION') NOT NULL;
