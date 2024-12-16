import { Inject, Injectable } from '@nestjs/common';
import * as jwt from 'jsonwebtoken'; // Para decodificar o token
import { UserRepository } from '../domain/repository/user.repository';
import { verifyUser } from './dto/user.dto';
import { WalletRepository } from 'src/modules/wallet/domain/repository/wallet.repository';

@Injectable()
export class VerifyUserUseCase {
  constructor(
    @Inject('UserRepository')
    private readonly userRepository: UserRepository,
    @Inject('WalletRepository')
    private readonly walletRepository: WalletRepository,
  ) {}

  async execute(token: string): Promise<verifyUser> {
    try {
      const decoded: any = jwt.decode(token);

      if (!decoded || !decoded.email) {
        throw new Error('Token inválido ou sem email');
      }

      console.log('decoded', decoded);

      let user = await this.userRepository.findByEmail(decoded.email);

      console.log('user', user);

      if (!user) {
        user = await this.userRepository.create({
          id: decoded.id,
          email: decoded.email,
          nickname: decoded.nickname || '',
          name: `${decoded.first_name} ${decoded.last_name}` || '',
          status_id: decoded.status_id,
        });

        const wallet = await this.walletRepository.create({
          user_name: decoded?.first_name,
        });

        console.log('wallet', wallet);

        if (wallet) {
          await this.userRepository.addWalletToUser(user.id, wallet.id);
        }
      }

      return {
        ...user,
        is_active: decoded.is_active,
      };
    } catch (error) {
      throw new Error('Erro ao processar o token ou criar o usuário');
    }
  }
}
