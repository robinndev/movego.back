import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { GetWalletUseCase } from '../application/use-cases/get-wallet.use-case';
import { GetWalletsByUserIdUseCase } from '../application/use-cases/get-wallets-by-user-id.use-case';
import { IncreaseBalanceUseCase } from '../application/use-cases/increase-balance.use-case';
import { DecreaseBalanceUseCase } from '../application/use-cases/decrease-balance.use-case';
import { UpdateWalletDto } from '../application/dto/update-wallet.dto';
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { TransferWalletDto } from '../application/dto/transfer-wallet.dto';
import { TransferBalanceUseCase } from '../application/use-cases/transfer-balance.use-case';
import { GetWalletAnalyticsUseCase } from '../application/use-cases/get-wallet-analytics.use-case';
import { GetUserWalletsWithIncomeExpensesUseCase } from '../application/use-cases/get-user-wallets-with-income-expenses.use-case';

@ApiTags('Wallet')
@Controller('wallet')
export class WalletController {
  constructor(
    private readonly getWalletUseCase: GetWalletUseCase,
    private readonly getWalletsByUserIdUseCase: GetWalletsByUserIdUseCase,
    private readonly increaseBalanceUseCase: IncreaseBalanceUseCase,
    private readonly decreaseBalanceUseCase: DecreaseBalanceUseCase,
    private readonly transferBalanceUseCase: TransferBalanceUseCase,
    private readonly getWalletAnalyticsUseCase: GetWalletAnalyticsUseCase,
    private readonly getUserWalletsWithIncomeExpensesUseCase: GetUserWalletsWithIncomeExpensesUseCase,
  ) {}

  @ApiOperation({ summary: 'Get wallet information' })
  @ApiResponse({
    status: 200,
    description: 'Wallet information retrieved successfully.',
  })
  @ApiResponse({ status: 404, description: 'Wallet not found.' })
  @Get('get-by-id/:id')
  async getWallet(@Param('id') id: string) {
    return this.getWalletUseCase.execute(id);
  }

  @ApiOperation({ summary: 'Get all wallets of a user' })
  @ApiResponse({ status: 200, description: 'Wallets retrieved successfully.' })
  @ApiResponse({ status: 404, description: 'User not found.' })
  @Get('user/:userId')
  async getWalletsByUserId(@Param('userId') userId: string) {
    return this.getWalletsByUserIdUseCase.execute(userId);
  }

  @ApiOperation({ summary: 'Increase wallet balance' })
  @ApiResponse({ status: 200, description: 'Balance increased successfully.' })
  @ApiResponse({ status: 404, description: 'Wallet not found.' })
  @ApiBody({
    type: UpdateWalletDto,
    description: 'Amount to be increased',
    examples: {
      increase_balance: {
        value: {
          amount: 100,
        },
      },
    },
  })
  @Patch(':id/increase')
  async increaseBalance(
    @Param('id') id: string,
    @Body() updateWalletDto: UpdateWalletDto,
  ) {
    return this.increaseBalanceUseCase.execute(id, updateWalletDto.amount);
  }

  @ApiOperation({ summary: 'Decrease wallet balance' })
  @ApiResponse({ status: 200, description: 'Balance decreased successfully.' })
  @ApiResponse({ status: 404, description: 'Wallet not found.' })
  @ApiResponse({ status: 400, description: 'Insufficient balance.' })
  @ApiBody({
    type: UpdateWalletDto,
    description: 'Amount to be decreased',
    examples: {
      decrease_balance: {
        value: {
          amount: 50,
        },
      },
    },
  })
  @Patch(':id/decrease')
  async decreaseBalance(
    @Param('id') id: string,
    @Body() updateWalletDto: UpdateWalletDto,
  ) {
    return this.decreaseBalanceUseCase.execute(id, updateWalletDto.amount);
  }

  @ApiOperation({ summary: 'Transfer balance from one wallet to another' })
  @ApiResponse({
    status: 200,
    description: 'Balance transferred successfully.',
  })
  @ApiResponse({ status: 404, description: 'Wallet or user not found.' })
  @ApiResponse({ status: 400, description: 'Insufficient balance.' })
  @ApiBody({
    type: TransferWalletDto,
    description: 'Transfer details',
    examples: {
      transfer_balance: {
        value: {
          from_wallet_id: 'wallet-id-123',
          to_wallet_id: 'user@example.com',
          category: 'Games',
          amount: 50,
        },
      },
    },
  })
  @Post('transfer')
  async transferBalance(@Body() transferWalletDto: TransferWalletDto) {
    return this.transferBalanceUseCase.execute(
      transferWalletDto.from_wallet_id,
      transferWalletDto.to_wallet_id,
      transferWalletDto.amount,
      transferWalletDto.category,
    );
  }

  @Get(':walletId/analytics')
  async getWalletAnalytics(@Param('walletId') walletId: string) {
    return this.getWalletAnalyticsUseCase.execute(walletId);
  }

  @Get('user/:userId/income-expenses')
  async getUserWalletsWithIncomeExpenses(@Param('userId') userId: string) {
    return this.getUserWalletsWithIncomeExpensesUseCase.execute(userId);
  }
}
