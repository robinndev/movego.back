export interface MachineStatusDTO {
  id: string;
  status: 'provisioning' | 'running' | 'stopped' | 'failed';
  ipAddress?: string;
  lastUpdated: Date;
  message?: string;
}
