'use client';

import React, { useState, useCallback } from 'react';
import Cropper, { Area } from 'react-easy-crop';
import { ZoomIn, ZoomOut, X, Check, Loader2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface HeroImageCropperModalProps {
  isOpen: boolean;
  imageSrc: string;
  onClose: () => void;
  onCropAndUpload: (croppedFile: File) => Promise<void>;
  isUploading?: boolean;
}

async function createCroppedImageFile(imageSrc: string, cropPixels: Area): Promise<File> {
  const image = new Image();
  image.src = imageSrc;
  image.crossOrigin = 'anonymous';

  await new Promise<void>((resolve, reject) => {
    image.onload = () => resolve();
    image.onerror = (err) => reject(err);
  });

  // Calculate target canvas size, max 1920px width locked to 16/8 aspect
  const targetWidth = Math.min(1920, Math.max(1280, Math.round(cropPixels.width)));
  const targetHeight = Math.round(targetWidth * (cropPixels.height / cropPixels.width));

  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    throw new Error('Canvas 2D context not available');
  }

  // Draw the cropped region from source image onto canvas
  ctx.drawImage(
    image,
    cropPixels.x,
    cropPixels.y,
    cropPixels.width,
    cropPixels.height,
    0,
    0,
    targetWidth,
    targetHeight
  );

  return new Promise<File>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Failed to create image blob from canvas'));
          return;
        }
        const file = new File([blob], `hero-banner-${Date.now()}.jpg`, {
          type: 'image/jpeg'
        });
        resolve(file);
      },
      'image/jpeg',
      0.85
    );
  });
}

export const HeroImageCropperModal: React.FC<HeroImageCropperModalProps> = ({
  isOpen,
  imageSrc,
  onClose,
  onCropAndUpload,
  isUploading = false,
}) => {
  const [crop, setCrop] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [zoom, setZoom] = useState<number>(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [processing, setProcessing] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const onCropComplete = useCallback((_croppedArea: Area, currentCroppedAreaPixels: Area) => {
    setCroppedAreaPixels(currentCroppedAreaPixels);
  }, []);

  if (!isOpen) return null;

  const handleConfirmCrop = async () => {
    if (!croppedAreaPixels) return;
    setProcessing(true);
    setErrorMessage(null);
    try {
      const croppedFile = await createCroppedImageFile(imageSrc, croppedAreaPixels);
      await onCropAndUpload(croppedFile);
    } catch (err: any) {
      console.error('Error generating cropped image:', err);
      setErrorMessage(err?.message || 'Failed to crop image. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-ink-900/80 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-4xl bg-paper border border-line rounded-md shadow-2xl overflow-hidden flex flex-col max-h-[95vh] text-left">
        {/* Modal Header */}
        <div className="p-4 bg-white border-b border-line flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-sm bg-gold-100 text-gold-700">
              <Sparkles className="w-4 h-4" />
            </span>
            <div>
              <h3 className="text-sm font-bold text-ink-900 uppercase tracking-wider">
                Hero Banner 16:8 Image Cropper
              </h3>
              <p className="text-[11px] text-ink-500">
                Drag to reposition · Slider to zoom · Locked to 16:8 desktop full-bleed aspect ratio (Max 1920px)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={processing || isUploading}
            className="text-ink-400 hover:text-ink-900 p-1 rounded-sm transition-colors disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cropper Workspace Area */}
        <div className="relative w-full h-[52vh] sm:h-[60vh] bg-ink-950 overflow-hidden">
          <Cropper
            image={imageSrc}
            crop={crop}
            zoom={zoom}
            aspect={16 / 8}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={onCropComplete}
            showGrid={true}
            style={{
              containerStyle: {
                backgroundColor: '#0a0a0a',
              },
              cropAreaStyle: {
                border: '2px solid #c5a880',
                boxShadow: '0 0 0 9999em rgba(0, 0, 0, 0.65)',
              },
            }}
          />
        </div>

        {/* Controls & Zoom Bar */}
        <div className="p-4 bg-white border-t border-line space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* Zoom Slider */}
            <div className="flex items-center gap-3 flex-1 max-w-md">
              <ZoomOut className="w-4 h-4 text-ink-400 shrink-0" />
              <input
                type="range"
                min={1}
                max={3}
                step={0.02}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="w-full accent-ink-900 cursor-pointer h-1.5 bg-line rounded-lg"
                aria-label="Zoom level"
              />
              <ZoomIn className="w-4 h-4 text-ink-400 shrink-0" />
              <span className="text-xs font-mono text-ink-600 min-w-[40px] text-right">
                {zoom.toFixed(1)}x
              </span>
            </div>

            {/* Quick Helper Pill */}
            <div className="text-[11px] text-ink-500 bg-cream/70 px-3 py-1 rounded-xs border border-line flex items-center gap-1.5 self-start sm:self-auto">
              <span>Aspect Ratio:</span>
              <strong className="font-mono text-ink-900 font-semibold">16:8 (2.0)</strong>
              <span>· High-Quality 85% JPEG Export</span>
            </div>
          </div>

          {errorMessage && (
            <div className="p-2.5 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-sm">
              {errorMessage}
            </div>
          )}

          {/* Action Buttons */}
          <div className="pt-2 border-t border-line flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                setCrop({ x: 0, y: 0 });
                setZoom(1);
              }}
              disabled={processing || isUploading}
              className="text-xs text-ink-600 hover:text-ink-900 underline transition-colors"
            >
              Reset Framing
            </button>

            <div className="flex items-center space-x-2">
              <Button
                type="button"
                variant="ghost"
                onClick={onClose}
                disabled={processing || isUploading}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="primary"
                onClick={handleConfirmCrop}
                disabled={processing || isUploading}
                className="flex items-center gap-2 px-6"
              >
                {processing || isUploading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>Processing & Uploading...</span>
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Crop & Upload</span>
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
