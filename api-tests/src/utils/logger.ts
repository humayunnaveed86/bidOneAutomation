import pino from 'pino';
import pretty from 'pino-pretty';

// Initialize the stream
const formatter = pretty.prettyFactory({
  colorize: true,
  translateTime: 'SYS:standard',
  ignore: 'pid,hostname'
});

export const logger = pino(
  {
    level: process.env.LOG_LEVEL || 'debug'
  },
  {
    write(msg) {
      console.log(formatter(JSON.parse(msg)));
    }
  }
);
