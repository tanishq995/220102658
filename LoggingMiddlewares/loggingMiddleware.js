import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const logFile = path.join(__dirname, 'access.log');

const loggingMiddleware = (req, res, next) => {
  const startTime = Date.now();
  res.on('finish', () => {
    const log = `${new Date().toISOString()} ${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - startTime}ms\n`;
    fs.appendFile(logFile, log, (err) => {
      if (err) console.error('Error writing to log file');
    });
  });
  next();
};

export default loggingMiddleware;
