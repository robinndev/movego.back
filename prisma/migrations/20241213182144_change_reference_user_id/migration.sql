-- DropForeignKey
ALTER TABLE `user_company` DROP FOREIGN KEY `user_company_user_id_fkey`;

-- DropForeignKey
ALTER TABLE `user_wallet` DROP FOREIGN KEY `user_wallet_user_id_fkey`;

-- AddForeignKey
ALTER TABLE `user_company` ADD CONSTRAINT `user_company_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `profile`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `user_wallet` ADD CONSTRAINT `user_wallet_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `profile`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
