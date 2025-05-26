export interface ProvisionMachineDTO {
  name: string;
  cpu: number;
  memory: number;
  disk: number;
  os: 'ubuntu' | 'windows' | 'debian';
  cloudProvider: 'aws' | 'huawei';
  region: string;
  instanceType: string;
}
