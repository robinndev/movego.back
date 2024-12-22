import { Injectable, Inject } from '@nestjs/common';
import { WalletRepository } from '../../domain/repository/wallet.repository';
import { WalletLogRepository } from '../../domain/repository/wallet-log.repository';
import { WalletLog } from '../../domain/entity/wallet-log.entity';

@Injectable()
export class GetUserWalletsWithIncomeExpensesUseCase {
  constructor(
    @Inject('WalletRepository')
    private readonly walletRepository: WalletRepository,
    @Inject('WalletLogRepository')
    private readonly walletLogRepository: WalletLogRepository,
  ) {}

  async execute(userId: string) {
    const wallets = await this.walletRepository.findByUserId(userId);

    console.log(wallets);
    const walletsWithIncomeExpenses = await Promise.all(
      wallets.map(async (wallet) => {
        const logs = await this.walletLogRepository.findByWalletId(wallet.id);
        const incomeExpensesTimeline = this.getIncomeExpensesTimeline(logs);
        return {
          wallet,
          incomeExpensesTimeline,
        };
      }),
    );

    return walletsWithIncomeExpenses;
  }

  private getIncomeExpensesTimeline(logs: WalletLog[]) {
    const incomeData = Array(12).fill(0);
    const expensesData = Array(12).fill(0);
    let totalIncome = 0;
    let totalExpenses = 0;

    console.log(logs);

    logs.forEach((log) => {
      const month = log.timestamp.getMonth();
      if (log.type === 'RECEIPT' || log.type === 'PURCHASE') {
        incomeData[month] += log.amount;
        totalIncome += log.amount;
      } else if (log.type === 'TRANSFER' || log.type === 'PAYMENT') {
        const positiveAmount = Math.abs(log.amount);
        expensesData[month] += positiveAmount;
        totalExpenses += positiveAmount;
      }
    });

    const incomePercent = (totalIncome / (totalIncome + totalExpenses)) * 100;
    const expensesPercent =
      (totalExpenses / (totalIncome + totalExpenses)) * 100;

    return [
      {
        value: 'income',
        label: 'Income',
        percent: incomePercent,
        total: totalIncome,
        chart: { series: [{ data: incomeData }] },
      },
      {
        value: 'expenses',
        label: 'Expenses',
        percent: expensesPercent,
        total: totalExpenses,
        chart: { series: [{ data: expensesData }] },
      },
    ];
  }
}
