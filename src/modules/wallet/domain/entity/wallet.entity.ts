export class Wallet {
  constructor(
    public balance: number,
    public readonly hash: string,
    public readonly name?: string,
    public readonly id?: string,
  ) {}
}
