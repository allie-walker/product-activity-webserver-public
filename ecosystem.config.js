module.exports = {
  apps: [
    {
      name: "product-activity-server",
      script: "./server/index.js",
      instances: 1,
      exec_mode: "cluster",
      cwd: "./",
      env: {
        NODE_ENV: "development"
      },
      env_production: {
        NODE_ENV: "production"
      },
      // Auto restart settings
      autorestart: true,
      max_memory_restart: "500M",
      
      // Watch files and restart on change (disable in production)
      watch: false,
      ignore_watch: ["node_modules", "uploads", "server/output", "/.git"],
      
      // Logging
      out_file: "./logs/out.log",
      error_file: "./logs/error.log",
      log_date_format: "YYYY-MM-DD HH:mm:ss Z",
      
      // Graceful shutdown
      kill_timeout: 5000,
      listen_timeout: 10000,
      
      // Environment variables from .env
      env_file: `${process.cwd()}/server/.env`
    },
    {
      name: "product-activity-client",
      script: "npm",
      args: "start",
      cwd: "./client",
      instances: 1,
      exec_mode: "fork",
      env: {
        NODE_ENV: "development"
      },
      env_production: {
        NODE_ENV: "production"
      },
      autorestart: true,
      watch: false,
      ignore_watch: ["node_modules", "dist", "/.git"],
      out_file: "./logs/client-out.log",
      error_file: "./logs/client-error.log",
      log_date_format: "YYYY-MM-DD HH:mm:ss Z",
      kill_timeout: 5000
    }
  ]
};
