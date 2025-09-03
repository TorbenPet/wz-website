import TransportStream from 'winston-transport';
import os from 'os';
import { networkInterfaces } from 'os';
import axios from 'axios';

const logRoute = '/api/logs';

// We'll pass the config from outside (from the NestJS ConfigService)
interface EnvironmentConfig {
  logServerBase: string;
  logAuth: string;
  nodeEnv: string;
}

export const logInstance = axios.create({
  timeout: 5000, // 5 second timeout
});

export enum LogLevel {
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
  DEBUG = 'DEBUG',
}

export type LogMetadata = {
  user: string; // required
  clientId?: number;
  [key: string]: any;
};

const levelToEnum = (lvl: any): LogLevel => {
  switch (lvl) {
    case 'error':
      return LogLevel.ERROR;
    case 'warn':
      return LogLevel.WARN;
    case 'debug':
      return LogLevel.DEBUG;
    case 'info':
      return LogLevel.INFO;
    default:
      return LogLevel.INFO;
  }
};

function getIPAddress(): string | null {
  const nets = networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === 'IPv4' && !net.internal) {
        return net.address;
      }
    }
  }
  return null;
}

interface HttpTransportConfig extends TransportStream.TransportStreamOptions {
  source?: string;
  productId: number;
  version?: string;
  envConfig: EnvironmentConfig;
}

interface LogInfo {
  level: string;
  message: string;
  metadata: LogMetadata;
  [key: string]: any;
}

export class HttpTransport extends TransportStream {
  private productId: number;
  private version: string;
  private source: string;
  private hostname: string;
  private ipAddress: string | null;
  private envConfig: EnvironmentConfig;

  constructor(config: HttpTransportConfig) {
    super({
      ...config,
      level: config.level ?? 'info',
    });

    this.productId = config.productId;
    this.version = config.version ?? 'n/a';
    this.source = config.source ?? 'main';
    this.hostname = os.hostname();
    this.ipAddress = getIPAddress();
    this.envConfig = config.envConfig;

    // Configure axios instance with the provided config
    logInstance.defaults.baseURL = this.envConfig.logServerBase;
    logInstance.defaults.headers.Authorization = `Bearer ${this.envConfig.logAuth}`;
  }

  async log(info: LogInfo, callback: () => void) {
    setImmediate(() => this.emit('logged', info));

    const { message, level, metadata, user: topLevelUser } = info;
    const { user: metadataUser, clientId } = metadata ?? {};

    // Support both top-level user and metadata.user
    const user = topLevelUser || metadataUser;

    if (!user) {
      console.warn('Log skipped — missing required "user" field');
      return callback();
    }

    // Skip HTTP logging if LOG_SERVER_BASE is not configured
    if (
      !this.envConfig.logServerBase ||
      this.envConfig.logServerBase === 'http://localhost:3001'
    ) {
      // Just call callback and return for console-only logging
      return callback();
    }

    const fullMessage = `[${user}] ${message}`;

    try {
      const res = await logInstance.post(logRoute, {
        clientId,
        productId: this.productId,
        version: this.version,
        ipAddress: this.ipAddress,
        hostname: this.hostname,
        source: this.source,
        message: JSON.stringify(fullMessage),
        logLevel: levelToEnum(level),
        stacktrace: info instanceof Error ? info.stack : null,
        environment: this.envConfig.nodeEnv === 'development' ? 'DEV' : 'PROD',
      });

      console.log('res: ', res);
      // Only log success in debug mode
      if (this.envConfig.nodeEnv === 'development') {
        console.log('HTTP log sent successfully');
      }
    } catch (error) {
      // Don't spam the console with HTTP transport errors in development
      if (this.envConfig.nodeEnv !== 'development') {
        console.error(
          'Failed to send log to HTTP server:',
          error?.response?.data?.message ?? error.message,
        );
      }
    } finally {
      callback();
    }
  }
}
