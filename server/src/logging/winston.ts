import winston from 'winston';
import { HttpTransport } from './httpTransport';
import Transport, { TransportStreamOptions } from 'winston-transport';
import { ConfigService } from '@nestjs/config';

/**
 * Custom console logger transport based on the commented-out logger functionality
 */
interface CustomConsoleTransportOptions extends TransportStreamOptions {
  source?: string;
}

class CustomConsoleTransport extends Transport {
  private source?: string;

  constructor(opts?: CustomConsoleTransportOptions) {
    super(opts);
    this.source = opts?.source;
  }

  log(info: any, callback: () => void) {
    const { level, message, ...meta } = info;
    const user = meta?.user || meta?.metadata?.user || 'unknown';
    const clientId = meta?.clientId || meta?.metadata?.clientId || 'n/a';

    const sourcePrefix = this.source ? `[${this.source}] ` : '';
    console.log(
      `[${level.toUpperCase()}] ${sourcePrefix}[${user} | clientId=${clientId}]: ${message}`,
      Object.keys(meta).length > 0 ? meta : undefined,
    );
    // console.dir(
    //   {
    //     message: `[${level.toUpperCase()}] ${sourcePrefix}[${user} | clientId=${clientId}]: ${message}`,
    //     meta: Object.keys(meta).length > 0 ? meta : undefined,
    //   },
    //   { depth: 9, colors: true }, // depth = how deep to inspect, colors = pretty output
    // );

    callback();
  }
}

// Factory function that accepts environment config
export const createCustomLogger = (
  source?: string,
  configService?: ConfigService,
) => {
  const envConfig = {
    logServerBase:
      configService?.get<string>('LOG_SERVER_BASE') || 'http://localhost:3001',
    logAuth: configService?.get<string>('LOG_AUTH') || 'default-token',
    nodeEnv: configService?.get<string>('NODE_ENV') || 'development',
  };

  return winston.createLogger({
    level: 'info', // Logs this level and below (can be set dynamically with logger.level)
    format: winston.format.combine(
      winston.format.timestamp(),
      winston.format.json(),
    ),
    transports: [
      new HttpTransport({
        source: source || 'main',
        productId: 69420,
        envConfig,
      }),
      new CustomConsoleTransport({ source: source || 'main' }),
    ],
    levels: { error: 0, warn: 1, info: 2, http: 3, debug: 4 }, // Define available log levels
  });
};

// Default logger for cases where ConfigService is not available
export const logger = createCustomLogger();
