import React, { useEffect, useRef } from 'react';
import jsQR from 'jsqr';

function QRScanner({ onScan }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: 'environment' } })
      .then((stream) => {
        video.srcObject = stream;
        const canvas = canvasRef.current;

        const scan = () => {
          if (video.readyState === video.HAVE_ENOUGH_DATA) {
            const ctx = canvas.getContext('2d');
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const code = jsQR(imageData.data, imageData.width, imageData.height);

            if (code && onScan) {
              onScan(code.data);
            }
          }
          requestAnimationFrame(scan);
        };
        scan();
      })
      .catch((err) => console.error('Camera access denied:', err));
  }, [onScan]);

  return (
    <div className="qr-scanner">
      <video ref={videoRef} style={{ width: '100%', maxWidth: '400px' }} />
      <canvas ref={canvasRef} style={{ display: 'none' }} />
    </div>
  );
}

export default QRScanner;
