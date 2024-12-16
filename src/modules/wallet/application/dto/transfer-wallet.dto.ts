export class TransferWalletDto {
  from_wallet_id: string;
  to_wallet_id: string;
  category?: string;
  amount: number;
}
