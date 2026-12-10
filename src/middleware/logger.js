const fs = require('fs');
const path = require('path');

const logDir = path.join(__dirname, '../../logs');
const logFile = path.join(logDir, 'requests.log');

/**
 * Temel Logger Middleware
 * Tum API isteklerinin HTTP metodunu, endpoint bilgisini, durum kodunu ve
 * zaman damgasini hem konsola hem de log dosyasina kaydeder.
 */
function logger(req, res, next) {
  const start = Date.now();
  const timestamp = new Date().toISOString();

  res.on('finish', () => {
    const duration = Date.now() - start;
    const logLine = `[${timestamp}] ${req.method} ${req.originalUrl} - ${res.statusCode} (${duration}ms)`;
    console.log(logLine);

    try {
      fs.mkdirSync(logDir, { recursive: true });
      fs.appendFileSync(logFile, logLine + '\n', 'utf8');
    } catch (_) {
      // Dosya yazma hatasi API yanitini engellemez
    }
  });

  next();
}

module.exports = logger;
