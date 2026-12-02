module.exports = {
  apps: [{
    name: 'borgwarner-garantia',
    script: 'server/server.js',
    cwd: __dirname,
    exec_mode: 'fork',
    instances: 1,
    max_memory_restart: '500M',
    time: true,
    env_production: { NODE_ENV: 'production', PORT: 3001 },
    out_file: './logs/borgwarner-out.log',
    error_file: './logs/borgwarner-error.log',
    merge_logs: true
  }]
};
