export interface CompressionResult {
  base64: string;
  dataUrl: string;
  mimeType: string;
  originalSizeBytes: number;
  compressedSizeBytes: number;
  originalSizeKb: number;
  compressedSizeKb: number;
  savedPercentage: number;
  width: number;
  height: number;
}

/**
 * Compresses an image client-side to optimize bandwidth and network latency.
 * Scales down high-res phone captures (e.g. 12MP/48MP) to max 1280px dimension
 * and applies JPEG compression at quality 0.75.
 */
export async function compressClientImage(
  fileOrDataUrl: File | Blob | string,
  maxWidth = 1280,
  maxHeight = 1280,
  quality = 0.75
): Promise<CompressionResult> {
  return new Promise((resolve, reject) => {
    let originalSizeBytes = 0;
    let imageSrc = '';

    if (typeof fileOrDataUrl !== 'string') {
      originalSizeBytes = (fileOrDataUrl as Blob).size;
      imageSrc = URL.createObjectURL(fileOrDataUrl as Blob);
    } else {
      // It's a data url or URL
      imageSrc = fileOrDataUrl;
      const head = 'data:image/jpeg;base64,';
      originalSizeBytes = Math.round((fileOrDataUrl.length - head.length) * 3 / 4);
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      try {
        let { width, height } = img;

        // Calculate aspect-ratio preserved dimensions
        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          throw new Error('Canvas 2D context not available');
        }

        // Draw image smoothed
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, width, height);

        const mimeType = 'image/jpeg';
        const dataUrl = canvas.toDataURL(mimeType, quality);
        const base64 = dataUrl.split(',')[1] || '';
        const compressedSizeBytes = Math.round((base64.length * 3) / 4);

        if (originalSizeBytes === 0) {
          originalSizeBytes = Math.round(compressedSizeBytes * 3.5); // estimate if original was raw
        }

        const originalSizeKb = Math.round(originalSizeBytes / 1024);
        const compressedSizeKb = Math.round(compressedSizeBytes / 1024);
        const savedPercentage = originalSizeBytes > compressedSizeBytes
          ? Math.round(((originalSizeBytes - compressedSizeBytes) / originalSizeBytes) * 100)
          : 0;

        if (typeof fileOrDataUrl !== 'string') {
          URL.revokeObjectURL(imageSrc);
        }

        resolve({
          base64,
          dataUrl,
          mimeType,
          originalSizeBytes,
          compressedSizeBytes,
          originalSizeKb,
          compressedSizeKb,
          savedPercentage,
          width,
          height,
        });
      } catch (err) {
        reject(err);
      }
    };

    img.onerror = (err) => {
      reject(new Error('Failed to load image for compression'));
    };

    img.src = imageSrc;
  });
}
