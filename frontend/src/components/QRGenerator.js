import React, { useEffect, useRef } from 'react';
import QRCode from 'qrcode';

function QRGenerator({ value, size = 256 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (value && canvasRef.current) {
      QRCode.toCanvas(canvasRef.current, value, { width: size }, (err) => {
        if (err) console.error('QR Code generation error:', err);
      });
    }
  }, [value, size]);

  return (
    <div className="qr-generator">
      <canvas ref={canvasRef} />
    </div>
  );
}

export default QRGenerator;
