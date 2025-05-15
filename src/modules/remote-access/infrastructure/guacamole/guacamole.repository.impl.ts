import { GuacamoleRepository } from '../../domain/repository/guacamole.repository';
import { Machine } from '../../domain/entity/machine.entity';
import { login, fetchTree, createTunnel } from './guacamole-client';
import { parseTreeToMachines } from '../utils/parse-tree.util';
import { Injectable } from '@nestjs/common';

@Injectable()
export class GuacamoleRepositoryImpl implements GuacamoleRepository {
  async listMachines(): Promise<Machine[]> {
    const token = await login();

    console.log('Token:', token);
    const tree = await fetchTree(token);
    return parseTreeToMachines(tree);
  }

  async connectToMachine(machineId: string) {
    const { token, clientId } = await createTunnel(machineId);
    return { token, clientId };
  }
}
