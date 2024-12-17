export class WalletLog {
  constructor(
    public readonly walletId: string,
    public readonly type: string,
    public readonly operation: string,
    public readonly amount: number,
    public readonly timestamp: Date,
    public readonly category?: string,
    public readonly details?: string,
    public readonly id?: string,
  ) {}
}
