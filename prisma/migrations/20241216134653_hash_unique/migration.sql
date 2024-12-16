/*
  Warnings:

  - A unique constraint covering the columns `[hash]` on the table `wallet` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX `wallet_hash_key` ON `wallet`(`hash`);
