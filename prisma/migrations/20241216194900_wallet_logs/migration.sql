-- CreateTable
CREATE TABLE `wallet_log` (
    `id` VARCHAR(191) NOT NULL,
    `type` ENUM('TRANSFER', 'PAYMENT', 'RECEIPT', 'PURCHASE') NOT NULL,
    `operation` VARCHAR(191) NOT NULL,
    `amount` DOUBLE NOT NULL,
    `timestamp` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `details` VARCHAR(191) NULL,
    `wallet_id` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `wallet_log` ADD CONSTRAINT `wallet_log_wallet_id_fkey` FOREIGN KEY (`wallet_id`) REFERENCES `wallet`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
