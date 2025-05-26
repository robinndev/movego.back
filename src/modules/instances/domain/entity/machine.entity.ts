export class Machine {
  constructor(
    public id: string,
    public name: string,
    public cpu: number,
    public memory: number,
    public disk: number,
    public os: string,
    public cloudProvider: string,
    public region: string,
    public status: 'provisioning' | 'running' | 'stopped' | 'failed',
    public ipAddress?: string,
    public instanceType?: string,
    public createdAt: Date = new Date(),
    public updatedAt: Date = new Date(),
    public message?: string,
  ) {}

  updateStatus(
    status: 'provisioning' | 'running' | 'stopped' | 'failed',
    message?: string,
    ipAddress?: string,
  ) {
    this.status = status;
    this.message = message;
    this.ipAddress = ipAddress;
    this.updatedAt = new Date();
  }
}
