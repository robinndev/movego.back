import * as fs from 'fs';
import * as path from 'path';

const moduleName = process.argv[2];

if (!moduleName) {
  console.error('❌ Informe o nome do módulo:');
  console.error('Exemplo: `npm run create:module remote-access`');
  process.exit(1);
}

const baseDir = path.join(__dirname, '..', 'src', 'modules', moduleName);
const capitalized = moduleName
  .split('-')
  .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
  .join('');

const structure = [
  'application/dto',
  'application/use-cases',
  'domain/entity',
  'domain/repository',
  'infrastructure',
  'presentation',
];

// Cria as pastas
structure.forEach((subPath) => {
  const fullPath = path.join(baseDir, subPath);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
    console.log(`✅ Criado: ${fullPath}`);
  }
});

const controllerFile = path.join(
  baseDir,
  'presentation',
  `${moduleName}.controller.ts`,
);

if (!fs.existsSync(controllerFile)) {
  const content = `import { Controller, Get } from '@nestjs/common';

@Controller('${moduleName}')
export class ${capitalized}Controller {
  @Get()
  findAll() {
    return '${capitalized}Controller funcionando!';
  }
}
`;
  fs.writeFileSync(controllerFile, content);
  console.log(`✅ Criado controller: ${controllerFile}`);
}
