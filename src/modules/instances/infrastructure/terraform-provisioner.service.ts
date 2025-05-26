import { Injectable } from '@nestjs/common';
import { exec } from 'child_process';
import { promisify } from 'util';
import * as path from 'path';
import * as fs from 'fs';

const execAsync = promisify(exec);

@Injectable()
export class TerraformProvisionerService {
  private terraformDir = path.resolve(__dirname, '../../../../terraform');

  async provisionMachine(
    machineId: string,
    variables: Record<string, any>,
  ): Promise<void> {
    const tfVarsPath = path.join(this.terraformDir, `${machineId}.tfvars`);

    // Gera arquivo .tfvars
    const tfVarsContent = Object.entries(variables)
      .map(([key, value]) => `${key} = "${value}"`)
      .join('\n');
    fs.writeFileSync(tfVarsPath, tfVarsContent);

    try {
      // Init
      await execAsync(`terraform init`, { cwd: this.terraformDir });

      // Apply com .tfvars
      await execAsync(
        `terraform apply -var-file="${machineId}.tfvars" -auto-approve`,
        {
          cwd: this.terraformDir,
        },
      );

      console.log(`✅ Provisionamento da máquina ${machineId} concluído.`);
    } catch (error) {
      console.error(`❌ Erro ao provisionar máquina ${machineId}:`, error);
      throw new Error('Erro no provisionamento via Terraform');
    } finally {
      // (Opcional) remover arquivo .tfvars
      fs.unlinkSync(tfVarsPath);
    }
  }
}
