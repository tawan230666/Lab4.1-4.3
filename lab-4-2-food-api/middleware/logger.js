/**
 * Simple request logger middleware
 * แสดงเวลา, เมธอด, URL, สถานะ, ระยะเวลา (ms)
 */
module.exports = function logger(req, res, next) {
  const start = Date.now();
  const ts = new Date().toISOString();
  res.on('finish', () => {
    const ms = Date.now() - start;
    console.log(`[${ts}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${ms}ms)`);
  });
  next();
};
