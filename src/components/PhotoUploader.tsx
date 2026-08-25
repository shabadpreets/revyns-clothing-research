import React, { useState, useRef, useEffect } from 'react';
import { 
  UploadCloud, 
  Camera, 
  RefreshCw, 
  CheckCircle2, 
  Info, 
  AlertCircle, 
  Sparkles,
  ArrowRight,
  Image as ImageIcon,
  Zap,
  Trash2
} from 'lucide-react';
import { SAMPLE_PHOTOS } from '../data/mockData';

interface PhotoUploaderProps {
  selectedPhoto: string | null;
  onPhotoSelected: (base64OrUrl: string) => void;
  onContinue: () => void;
}

export const PhotoUploader: React.FC<PhotoUploaderProps> = ({
  selectedPhoto,
  onPhotoSelected,
  onContinue,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  // Stop camera when unmounting or deactivated
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const handleFileChange = (file: File) => {
    if (!file) return;
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      alert('Please upload a JPG, JPEG, PNG, or WEBP image.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onPhotoSelected(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const startCamera = async () => {
    setCameraError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false
      });
      mediaStreamRef.current = stream;
      setIsCameraActive(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err: any) {
      console.error('Camera access error:', err);
      setCameraError('Unable to access camera. Please check your browser permissions or upload an image file instead.');
    }
  };

  const stopCamera = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => track.stop());
      mediaStreamRef.current = null;
    }
    setIsCameraActive(false);
  };

  const capturePhoto = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
      onPhotoSelected(dataUrl);
      stopCamera();
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      
      {/* Header Info */}
      <div className="text-center space-y-2">
        <h2 className="font-editorial text-3xl sm:text-4xl text-white font-normal">
          Upload Your Photo
        </h2>
        <p className="text-sm text-zinc-400 max-w-lg mx-auto">
          Upload a photo of your current outfit or take a live picture to receive AI-powered clothing recommendations and style transformations.
        </p>
      </div>

      {/* Photo Requirements Callout */}
      <div className="bg-zinc-900/70 border border-zinc-800 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-violet-950/60 border border-violet-800/40 text-violet-400 mt-0.5 flex-shrink-0">
            <Info className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs uppercase font-bold text-zinc-200 tracking-wider">
              Photo Recommendations
            </h4>
            <ul className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-1.5 text-xs text-zinc-400">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Clear lighting</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Clothing visible</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Avoid heavy blur</span>
              </li>
              <li className="flex items-center gap-1.5 text-violet-300 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-violet-400" />
                <span>Face not required</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Main Upload Card */}
      <div className="bg-[#0e0e12] border border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        
        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/jpg,image/png,image/webp"
          className="hidden"
          onChange={(e) => {
            if (e.target.files && e.target.files[0]) {
              handleFileChange(e.target.files[0]);
            }
          }}
        />

        {/* Live Camera View */}
        {isCameraActive ? (
          <div className="flex flex-col items-center space-y-4">
            <div className="relative w-full max-w-md aspect-[3/4] sm:aspect-[4/3] rounded-xl overflow-hidden bg-black border border-zinc-700">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 px-2 py-1 rounded bg-black/60 backdrop-blur-md text-[11px] text-white flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                <span>Live Camera</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                id="camera-capture-btn"
                onClick={capturePhoto}
                className="px-6 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-violet-600/30"
              >
                <Camera className="w-4 h-4" />
                <span>Capture Photo</span>
              </button>
              <button
                id="camera-cancel-btn"
                onClick={stopCamera}
                className="px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : selectedPhoto ? (
          
          /* Uploaded Photo Preview Card */
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative w-full md:w-1/2 max-w-sm aspect-[3/4] rounded-2xl overflow-hidden border border-zinc-700 bg-zinc-950 shadow-inner group">
              <img
                src={selectedPhoto}
                alt="Selected outfit preview"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <span className="text-xs text-white flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  Ready for AI styling analysis
                </span>
              </div>
            </div>

            <div className="w-full md:w-1/2 space-y-6 text-left">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-violet-400 bg-violet-950/60 border border-violet-800/40 px-2 py-0.5 rounded">
                  Photo Selected
                </span>
                <h3 className="text-2xl font-editorial text-white mt-2">
                  Image Ready for Analysis
                </h3>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  Revyns AI will identify clothing pieces, textures, and dominant colors from this image to formulate custom style combinations.
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  id="photo-continue-btn"
                  onClick={onContinue}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-violet-600/30 active:scale-95 transition-all"
                >
                  <span>Continue to Preferences</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  id="photo-change-btn"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-3 rounded-xl bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 hover:text-white text-xs font-medium flex items-center justify-center gap-2 transition-colors border border-zinc-700"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Change Photo</span>
                </button>
              </div>
            </div>
          </div>

        ) : (

          /* Drag & Drop Upload Zone */
          <div
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center transition-all ${
              isDragging 
                ? 'border-violet-500 bg-violet-950/20 scale-[0.99]' 
                : 'border-zinc-700 hover:border-zinc-500 bg-zinc-950/40'
            }`}
          >
            <div className="max-w-md mx-auto space-y-5">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-zinc-900 border border-zinc-700 flex items-center justify-center text-violet-400 shadow-inner">
                <UploadCloud className="w-8 h-8" />
              </div>

              <div className="space-y-1.5">
                <h3 className="text-lg font-bold text-white tracking-wide">
                  Drag and drop your photo here
                </h3>
                <p className="text-xs text-zinc-400">
                  Supports JPG, JPEG, PNG, WEBP (up to 20MB)
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  id="upload-file-btn"
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-md shadow-violet-600/30 transition-transform active:scale-95"
                >
                  <UploadCloud className="w-4 h-4" />
                  <span>Upload a Photo</span>
                </button>

                <button
                  id="take-photo-btn"
                  type="button"
                  onClick={startCamera}
                  className="px-5 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium flex items-center gap-2 border border-zinc-700 transition-colors"
                >
                  <Camera className="w-4 h-4 text-violet-400" />
                  <span>Take a Photo</span>
                </button>
              </div>

              {cameraError && (
                <div className="p-3 rounded-lg bg-red-950/40 border border-red-800 text-red-300 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{cameraError}</span>
                </div>
              )}
            </div>
          </div>
        )}

      </div>

      {/* Preset Demo Photos Section for instant testing */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-violet-400" />
            <h4 className="text-xs uppercase font-bold text-zinc-300 tracking-wider">
              Or Try A Sample Outfit Photo
            </h4>
          </div>
          <span className="text-[11px] text-zinc-500 font-mono">Instant test preset</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {SAMPLE_PHOTOS.map((sample) => (
            <button
              key={sample.id}
              id={`sample-photo-${sample.id}`}
              onClick={() => onPhotoSelected(sample.url)}
              className={`group relative aspect-[3/4] rounded-xl overflow-hidden border text-left transition-all ${
                selectedPhoto === sample.url
                  ? 'border-violet-500 ring-2 ring-violet-500/50 scale-[1.02]'
                  : 'border-zinc-800 hover:border-zinc-600'
              }`}
            >
              <img
                src={sample.url}
                alt={sample.label}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-3 flex flex-col justify-end">
                <span className="text-[10px] font-mono text-violet-300 uppercase tracking-tight">
                  {sample.genderHint}
                </span>
                <span className="text-xs font-semibold text-white leading-tight mt-0.5">
                  {sample.label}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

    </div>
  );
};
