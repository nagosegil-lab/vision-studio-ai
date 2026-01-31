/**
 * Watermark utility for adding logo watermark to images
 * Used for free/trial users - premium users get clean images
 */

export interface WatermarkOptions {
  logoUrl?: string;
  text?: string;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left' | 'center';
  opacity?: number;
  fontSize?: number;
}

const DEFAULT_OPTIONS: Required<WatermarkOptions> = {
  logoUrl: '',
  text: 'Vision Studio AI',
  position: 'bottom-right',
  opacity: 0.6,
  fontSize: 24,
};

/**
 * Adds watermark to an image
 * @param imageUrl - Base64 or URL of the image
 * @param options - Watermark configuration
 * @returns Promise resolving to watermarked image as base64 data URL
 */
export async function addWatermark(
  imageUrl: string,
  options: WatermarkOptions = {}
): Promise<string> {
  const opts = { ...DEFAULT_OPTIONS, ...options };

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        if (!ctx) {
          reject(new Error('Could not get canvas context'));
          return;
        }

        // Set canvas dimensions to match image
        canvas.width = img.width;
        canvas.height = img.height;

        // Draw the original image
        ctx.drawImage(img, 0, 0);

        // Add watermark
        if (opts.logoUrl) {
          // If logo URL provided, load and add logo
          const logoImg = new Image();
          logoImg.crossOrigin = 'anonymous';
          logoImg.onload = () => {
            const logoSize = Math.min(canvas.width, canvas.height) * 0.15; // 15% of smaller dimension
            const { x, y } = getWatermarkPosition(
              canvas.width,
              canvas.height,
              logoSize,
              logoSize,
              opts.position
            );

            ctx.globalAlpha = opts.opacity;
            ctx.drawImage(logoImg, x, y, logoSize, logoSize);
            ctx.globalAlpha = 1.0;

            resolve(canvas.toDataURL('image/png'));
          };
          logoImg.onerror = () => {
            // Fallback to text if logo fails to load
            addTextWatermark(ctx, canvas.width, canvas.height, opts);
            resolve(canvas.toDataURL('image/png'));
          };
          logoImg.src = opts.logoUrl;
        } else {
          // Add text watermark
          addTextWatermark(ctx, canvas.width, canvas.height, opts);
          resolve(canvas.toDataURL('image/png'));
        }
      } catch (error) {
        reject(error);
      }
    };

    img.onerror = () => {
      reject(new Error('Failed to load image'));
    };

    // Handle base64 or URL
    if (imageUrl.startsWith('data:')) {
      img.src = imageUrl;
    } else {
      img.src = imageUrl;
    }
  });
}

/**
 * Adds text watermark to canvas
 */
function addTextWatermark(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  options: Required<WatermarkOptions>
) {
  ctx.save();

  // Set font style
  const fontFamily = 'system-ui, -apple-system, sans-serif';
  ctx.font = `bold ${options.fontSize}px ${fontFamily}`;
  ctx.fillStyle = 'rgba(255, 255, 255, ' + options.opacity + ')';
  ctx.strokeStyle = 'rgba(0, 0, 0, ' + options.opacity * 0.5 + ')';
  ctx.lineWidth = 2;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Measure text
  const metrics = ctx.measureText(options.text);
  const textWidth = metrics.width;
  const textHeight = options.fontSize;

  // Position watermark
  const { x, y } = getWatermarkPosition(width, height, textWidth, textHeight, options.position);

  // Draw text with stroke for visibility
  ctx.strokeText(options.text, x, y);
  ctx.fillText(options.text, x, y);

  ctx.restore();
}

/**
 * Calculate watermark position based on position option
 */
function getWatermarkPosition(
  width: number,
  height: number,
  watermarkWidth: number,
  watermarkHeight: number,
  position: WatermarkOptions['position']
): { x: number; y: number } {
  const padding = 20;

  switch (position) {
    case 'bottom-right':
      return {
        x: width - watermarkWidth / 2 - padding,
        y: height - watermarkHeight / 2 - padding,
      };
    case 'bottom-left':
      return {
        x: watermarkWidth / 2 + padding,
        y: height - watermarkHeight / 2 - padding,
      };
    case 'top-right':
      return {
        x: width - watermarkWidth / 2 - padding,
        y: watermarkHeight / 2 + padding,
      };
    case 'top-left':
      return {
        x: watermarkWidth / 2 + padding,
        y: watermarkHeight / 2 + padding,
      };
    case 'center':
      return {
        x: width / 2,
        y: height / 2,
      };
    default:
      return {
        x: width - watermarkWidth / 2 - padding,
        y: height - watermarkHeight / 2 - padding,
      };
  }
}

/**
 * Check if user should get watermarked version
 * Returns true if user is on free trial or has insufficient credits
 */
export function shouldWatermark(credits: number, isPremium: boolean = false): boolean {
  // Premium users (purchased credits) get clean images
  // Free trial users get watermarked images
  return !isPremium && credits < 5; // Less than 5 credits = trial user
}
