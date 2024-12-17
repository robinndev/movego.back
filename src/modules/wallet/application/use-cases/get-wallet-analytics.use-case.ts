import { Injectable, Inject } from '@nestjs/common';
import { WalletLog } from '../../domain/entity/wallet-log.entity';
import { WalletLogRepository } from '../../domain/repository/wallet-log.repository';

@Injectable()
export class GetWalletAnalyticsUseCase {
  constructor(
    @Inject('WalletLogRepository')
    private readonly walletLogRepository: WalletLogRepository,
  ) {}

  async execute(walletId: string) {
    const logs = await this.walletLogRepository.findByWalletId(walletId);

    const incomeExpensesTimeline = this.getIncomeExpensesTimeline(logs);
    const balanceStatistics = this.getBalanceStatistics(logs);
    const expensesByCategory = this.getExpensesByCategory(logs);
    const recentTransactions = this.getRecentTransactions(logs);

    return {
      incomeExpensesTimeline,
      balanceStatistics,
      expensesByCategory,
      recentTransactions,
    };
  }

  private getIncomeExpensesTimeline(logs: WalletLog[]) {
    const incomeData = Array(12).fill(0);
    const expensesData = Array(12).fill(0);
    let totalIncome = 0;
    let totalExpenses = 0;

    logs.forEach((log) => {
      const month = log.timestamp.getMonth();
      if (log.type === 'RECEIPT') {
        incomeData[month] += log.amount;
        totalIncome += log.amount;
      } else if (
        log.type === 'TRANSFER' ||
        log.type === 'PAYMENT' ||
        log.type === 'PURCHASE'
      ) {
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
        percent: -expensesPercent,
        total: totalExpenses,
        chart: { series: [{ data: expensesData }] },
      },
    ];
  }

  private getBalanceStatistics(logs: WalletLog[]) {
    const weeklyData = Array(52)
      .fill(0)
      .map(() => ({ used: 0, remaining: 0, transferred: 0 }));
    const monthlyData = Array(12)
      .fill(0)
      .map(() => ({ used: 0, remaining: 0, transferred: 0 }));
    const yearlyData = {};

    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    const weeksInMonth = this.getWeeksInMonth(currentYear, currentMonth);

    logs.forEach((log) => {
      const year = log.timestamp.getFullYear();
      const month = log.timestamp.getMonth();
      const week = this.getWeekOfMonth(log.timestamp);

      if (!yearlyData[year]) {
        yearlyData[year] = { used: 0, remaining: 0, transferred: 0 };
      }

      if (log.type === 'RECEIPT') {
        weeklyData[week].remaining += log.amount;
        monthlyData[month].remaining += log.amount;
        yearlyData[year].remaining += log.amount;
      } else if (log.type === 'TRANSFER') {
        const positiveAmount = Math.abs(log.amount);
        weeklyData[week].transferred += positiveAmount;
        monthlyData[month].transferred += positiveAmount;
        yearlyData[year].transferred += positiveAmount;
      } else if (log.type === 'PAYMENT' || log.type === 'PURCHASE') {
        const positiveAmount = Math.abs(log.amount);
        weeklyData[week].used += positiveAmount;
        monthlyData[month].used += positiveAmount;
        yearlyData[year].used += positiveAmount;
      }
    });

    const weeklyCategories = Array.from(
      { length: weeksInMonth },
      (_, i) => `Week ${i + 1}`,
    );
    const monthlyCategories = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];
    const yearlyCategories = Object.keys(yearlyData).sort();

    return {
      series: [
        {
          name: 'Weekly',
          categories: weeklyCategories,
          data: [
            {
              name: 'Usados',
              data: weeklyData.slice(0, weeksInMonth).map((d) => d.used),
            },
            {
              name: 'Restantes',
              data: weeklyData.slice(0, weeksInMonth).map((d) => d.remaining),
            },
            {
              name: 'Transferidos',
              data: weeklyData.slice(0, weeksInMonth).map((d) => d.transferred),
            },
          ],
        },
        {
          name: 'Monthly',
          categories: monthlyCategories,
          data: [
            { name: 'Usados', data: monthlyData.map((d) => d.used) },
            { name: 'Restantes', data: monthlyData.map((d) => d.remaining) },
            {
              name: 'Transferidos',
              data: monthlyData.map((d) => d.transferred),
            },
          ],
        },
        {
          name: 'Yearly',
          categories: yearlyCategories,
          data: [
            {
              name: 'Usados',
              data: yearlyCategories.map((year) => yearlyData[year].used),
            },
            {
              name: 'Restantes',
              data: yearlyCategories.map((year) => yearlyData[year].remaining),
            },
            {
              name: 'Transferidos',
              data: yearlyCategories.map(
                (year) => yearlyData[year].transferred,
              ),
            },
          ],
        },
      ],
    };
  }

  private getWeekOfMonth(date: Date) {
    const firstDayOfMonth = new Date(date.getFullYear(), date.getMonth(), 1);
    const pastDaysOfMonth =
      (date.getTime() - firstDayOfMonth.getTime()) / 86400000;
    return Math.ceil((pastDaysOfMonth + firstDayOfMonth.getDay() + 1) / 7);
  }

  private getWeeksInMonth(year: number, month: number) {
    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);
    const daysInMonth =
      (lastDayOfMonth.getTime() - firstDayOfMonth.getTime()) / 86400000 + 1;
    return Math.ceil((daysInMonth + firstDayOfMonth.getDay()) / 7);
  }

  private getExpensesByCategory(logs: WalletLog[]) {
    const expensesByCategory = {};

    logs.forEach((log) => {
      if (
        log.type === 'TRANSFER' ||
        log.type === 'PAYMENT' ||
        log.type === 'PURCHASE'
      ) {
        if (!expensesByCategory[log.category]) {
          expensesByCategory[log.category] = 0;
        }
        expensesByCategory[log.category] += log.amount;
      }
    });

    const series = Object.keys(expensesByCategory).map((category) => ({
      label: category,
      value: expensesByCategory[category],
    }));

    return { series };
  }

  private getRecentTransactions(logs: WalletLog[]) {
    return logs
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, 5)
      .map((log) => ({
        date: log.timestamp,
        type: log.type,
        amount: log.amount,
        details: log.details,
      }));
  }
}
