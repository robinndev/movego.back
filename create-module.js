const fs = require('fs');
const path = require('path');

// Função para criar pastas recursivamente
function createDirectoryRecursively(directoryPath) {
  if (!fs.existsSync(directoryPath)) {
    fs.mkdirSync(directoryPath, { recursive: true });
    console.log(`📁 Created: ${directoryPath}`);
  }
}

// Função para criar subpastas específicas dentro de uma camada
function createLayerDirectories(basePath, subDirs) {
  subDirs.forEach((subDir) => {
    createDirectoryRecursively(path.join(basePath, subDir));
  });
}

// Função para criar o módulo
function createModule(moduleName) {
  if (!moduleName) {
    console.error('❌ Error: You must provide a module name.');
    return;
  }

  const baseDir = path.join(__dirname, 'src', 'modules', moduleName);
  console.log(`🚀 Creating module: ${moduleName}...`);

  // Criar as camadas principais
  const layers = {
    application: ['dto'],
    domain: ['entity', 'repository'],
    infrastructure: [],
    presentation: [],
  };

  Object.keys(layers).forEach((layer) => {
    const layerPath = path.join(baseDir, layer);
    createDirectoryRecursively(layerPath);
    createLayerDirectories(layerPath, layers[layer]);
  });

  console.log(`✅ Module "${moduleName}" created successfully!`);
}

// Captura o argumento do nome do módulo
const args = process.argv.slice(2);
const moduleName = args[0]?.toLowerCase()?.replace(/\s+/g, '-'); // Nome do módulo em kebab-case

createModule(moduleName);
