const path = require('path');

module.exports = {
  apps: [
    {
      name: 'wz-crm',
      cwd: path.join(__dirname, 'dist', 'server'),
      script: 'main.js',
      instances: 1,
      exec_mode: 'fork',
      watch: false,
      restart_delay: 3000,
      env: {
        NODE_ENV: 'production',
      },
    },
  ],
};
