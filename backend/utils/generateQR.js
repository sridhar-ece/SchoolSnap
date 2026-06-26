const QRCode = require('qrcode');

const generateQR = async (text, path) => {
  await QRCode.toFile(path, text, { width: 300 });
};

module.exports = generateQR;
