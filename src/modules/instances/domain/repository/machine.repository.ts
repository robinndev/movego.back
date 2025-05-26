import { Machine } from '../entity/machine.entity';

export const MACHINE_REPOSITORY = Symbol('MachineRepository');

export interface MachineRepository {
  create(machine: Machine): Promise<void>;
  update(machine: Machine): Promise<void>;
  findById(id: string): Promise<Machine | null>;
  findAll(): Promise<Machine[]>;
  delete(id: string): Promise<void>;
}
