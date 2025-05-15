import { Machine } from '../entity/machine.entity';

// src/modules/remote-access/domain/repository/guacamole.repository.ts
export const GUACAMOLE_REPOSITORY = Symbol('GuacamoleRepository');

export interface GuacamoleRepository {
  listMachines(): Promise<Machine[]>;
  connectToMachine(
    machineId: string,
  ): Promise<{ token: string; clientId: string }>;
}
