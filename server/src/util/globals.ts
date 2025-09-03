import fs from 'fs';
import path from 'path';

// Find package.json from the current working directory (server root)
const pkgPath = path.join(process.cwd(), 'package.json');
export const version = JSON.parse(fs.readFileSync(pkgPath, 'utf-8')).version;
