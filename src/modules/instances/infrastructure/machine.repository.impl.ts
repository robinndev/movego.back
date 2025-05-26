import { Machine } from '../domain/entity/machine.entity';
import { MachineRepository } from '../domain/repository/machine.repository';

export class InMemoryMachineRepository implements MachineRepository {
  findAll(): Promise<Machine[]> {
    throw new Error('Method not implemented.');
  }
  delete(): Promise<void> {
    throw new Error('Method not implemented.');
  }
  private machines: Machine[] = [];

  async create(machine: Machine): Promise<void> {
    this.machines.push(machine);
    console.log('[Repository] Máquina provisionada:', machine);
  }

  async findById(id: string): Promise<Machine | null> {
    return this.machines.find((m) => m.id === id) || null;
  }

  async update(machine: Machine): Promise<void> {
    const index = this.machines.findIndex((m) => m.id === machine.id);
    if (index >= 0) {
      this.machines[index] = machine;
    }
  }
}
