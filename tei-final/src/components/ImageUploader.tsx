import React, { useState, useRef } from 'react';
import { Upload, Link as LinkIcon, Image as ImageIcon, X, Check, RefreshCw, AlertCircle, Plus, Trash2, Layers, Sparkles } from 'lucide-react';

export const compressImageFile = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      return reject(new Error('Bukan file gambar'));
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 960;
        const MAX_HEIGHT = 720;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height = Math.round((height * MAX_WIDTH) / width);
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width = Math.round((width * MAX_HEIGHT) / height);
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, 0, 0, width, height);
          const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.75);
          resolve(compressedDataUrl);
        } else {
          resolve(event.target?.result as string);
        }
      };
      img.onerror = () => resolve(event.target?.result as string);
      img.src = event.target?.result as string;
    };
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
};

export interface MultiUploadItem {
  url: string;
  title: string;
  badge?: string;
  location?: string;
  description?: string;
}

interface MultiImageUploaderProps {
  onUploadPhotos: (photos: MultiUploadItem[]) => void;
  onClose?: () => void;
  defaultBadge?: string;
  defaultLocation?: string;
}

export const MultiImageUploader: React.FC<MultiImageUploaderProps> = ({
  onUploadPhotos,
  onClose,
  defaultBadge = 'DOKUMENTASI PRESTASI',
  defaultLocation = 'SMKN 1 Jabon'
}) => {
  const [items, setItems] = useState<MultiUploadItem[]>([]);
  const [activeTab, setActiveTab] = useState<'files' | 'urls'>('files');
  const [isProcessing, setIsProcessing] = useState(false);
  const [commonBadge, setCommonBadge] = useState(defaultBadge);
  const [commonLocation, setCommonLocation] = useState(defaultLocation);
  const [rawUrlsText, setRawUrlsText] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFilesSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsProcessing(true);
    const newItems: MultiUploadItem[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (!file.type.startsWith('image/')) continue;
      try {
        const compressedUrl = await compressImageFile(file);
        // Clean filename for initial title
        const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
        const formattedTitle = cleanName.charAt(0).toUpperCase() + cleanName.slice(1);
        newItems.push({
          url: compressedUrl,
          title: formattedTitle || `Foto Prestasi #${items.length + newItems.length + 1}`,
          badge: commonBadge,
          location: commonLocation,
          description: 'Dokumentasi perakitan, pengujian, dan prestasi kompetisi robotika otomasi TEI SMKN 1 Jabon.'
        });
      } catch (err) {
        console.error('Gagal memproses file:', file.name, err);
      }
    }

    setItems(prev => [...prev, ...newItems]);
    setIsProcessing(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleAddUrls = () => {
    if (!rawUrlsText.trim()) return;
    const lines = rawUrlsText.split(/[\n,]+/).map(s => s.trim()).filter(Boolean);
    const newItems: MultiUploadItem[] = lines.map((url, idx) => ({
      url,
      title: `Foto Prestasi #${items.length + idx + 1}`,
      badge: commonBadge,
      location: commonLocation,
      description: 'Dokumentasi prestasi robotika TEI SMKN 1 Jabon.'
    }));
    setItems(prev => [...prev, ...newItems]);
    setRawUrlsText('');
  };

  const handleRemoveItem = (index: number) => {
    setItems(prev => prev.filter((_, i) => i !== index));
  };

  const handleUpdateItemTitle = (index: number, newTitle: string) => {
    setItems(prev => prev.map((item, i) => i === index ? { ...item, title: newTitle } : item));
  };

  const handleUpdateItemBadge = (index: number, newBadge: string) => {
    setItems(prev => prev.map((item, i) => i === index ? { ...item, badge: newBadge } : item));
  };

  const handleSubmitAll = () => {
    if (items.length === 0) {
      alert('Pilih atau masukkan setidaknya 1 foto terlebih dahulu.');
      return;
    }
    onUploadPhotos(items);
    if (onClose) onClose();
  };

  return (
    <div className="space-y-4">
      {/* Settings Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-800/80 p-3 rounded-xl border border-slate-700 text-xs">
        <div>
          <label className="block text-slate-300 font-semibold mb-1">
            Kategori / Badge Bawaan:
          </label>
          <input
            type="text"
            value={commonBadge}
            onChange={(e) => setCommonBadge(e.target.value)}
            placeholder="e.g. JUARA 1 NASIONAL, TIM ROBOTIK, DOKUMENTASI"
            className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-amber-400"
          />
        </div>
        <div>
          <label className="block text-slate-300 font-semibold mb-1">
            Lokasi / Tempat Bawaan:
          </label>
          <input
            type="text"
            value={commonLocation}
            onChange={(e) => setCommonLocation(e.target.value)}
            placeholder="e.g. Arena LKS Nasional, Jakarta"
            className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-amber-400"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
        <button
          type="button"
          onClick={() => setActiveTab('files')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
            activeTab === 'files'
              ? 'bg-amber-400 text-slate-950 shadow'
              : 'bg-slate-800 text-slate-300 hover:text-white'
          }`}
        >
          <Upload className="w-3.5 h-3.5" />
          <span>Pilih Banyak File Gambar</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('urls')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
            activeTab === 'urls'
              ? 'bg-amber-400 text-slate-950 shadow'
              : 'bg-slate-800 text-slate-300 hover:text-white'
          }`}
        >
          <LinkIcon className="w-3.5 h-3.5" />
          <span>Tempel Banyak URL Web</span>
        </button>
      </div>

      {activeTab === 'files' ? (
        <div className="border-2 border-dashed border-slate-700 hover:border-amber-400/80 rounded-2xl p-6 text-center transition bg-slate-900/50">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            onChange={handleFilesSelected}
            className="hidden"
            id="multi-image-input"
          />
          <label htmlFor="multi-image-input" className="cursor-pointer block space-y-3">
            <div className="w-12 h-12 rounded-full bg-blue-900/50 text-amber-400 border border-blue-700 flex items-center justify-center mx-auto shadow-inner">
              {isProcessing ? (
                <RefreshCw className="w-6 h-6 animate-spin text-amber-400" />
              ) : (
                <Layers className="w-6 h-6" />
              )}
            </div>
            <div>
              <p className="font-bold text-sm text-white">
                {isProcessing ? 'Memproses dan Mengompresi Foto...' : 'Klik untuk Memilih Banyak Foto Sekaligus'}
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Bisa pilih 3, 5, 10, atau lebih foto dari galeri HP atau komputer (JPG, PNG, WebP).
              </p>
            </div>
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold rounded-xl shadow-md transition">
              + Pilih File Foto
            </span>
          </label>
        </div>
      ) : (
        <div className="space-y-3 bg-slate-900/60 p-4 rounded-xl border border-slate-700">
          <label className="block text-xs font-bold text-slate-300">
            Masukkan Daftar URL Gambar (Satu per baris):
          </label>
          <textarea
            rows={4}
            value={rawUrlsText}
            onChange={(e) => setRawUrlsText(e.target.value)}
            placeholder="https://images.unsplash.com/...&#10;https://images.unsplash.com/...&#10;https://..."
            className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white font-mono text-xs focus:outline-none focus:border-amber-400"
          />
          <button
            type="button"
            onClick={handleAddUrls}
            disabled={!rawUrlsText.trim()}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 transition"
          >
            <Plus className="w-4 h-4" />
            <span>Tambahkan URL ke Daftar</span>
          </button>
        </div>
      )}

      {/* List of Loaded Photos for Confirmation */}
      {items.length > 0 && (
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-amber-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{items.length} Foto Siap Diunggah</span>
            </span>
            <button
              type="button"
              onClick={() => setItems([])}
              className="text-rose-400 hover:text-rose-300 text-[11px]"
            >
              Kosongkan Daftar
            </button>
          </div>

          <div className="max-h-60 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
            {items.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 bg-slate-900 p-2 rounded-xl border border-slate-800"
              >
                <img
                  src={item.url}
                  alt={`Preview ${idx + 1}`}
                  className="w-12 h-12 object-cover rounded-lg shrink-0 border border-slate-700"
                />
                <div className="flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => handleUpdateItemTitle(idx, e.target.value)}
                    placeholder="Judul foto..."
                    className="px-2 py-1 bg-slate-950 border border-slate-700 rounded-lg text-xs text-white truncate focus:outline-none focus:border-amber-400"
                  />
                  <input
                    type="text"
                    value={item.badge || ''}
                    onChange={(e) => handleUpdateItemBadge(idx, e.target.value)}
                    placeholder="Badge/Label..."
                    className="px-2 py-1 bg-slate-950 border border-slate-700 rounded-lg text-xs text-amber-300 truncate focus:outline-none focus:border-amber-400"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveItem(idx)}
                  className="p-1.5 text-rose-400 hover:bg-rose-950/40 rounded-lg transition"
                  title="Hapus foto ini"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition"
              >
                Batal
              </button>
            )}
            <button
              type="button"
              onClick={handleSubmitAll}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black text-xs flex items-center gap-2 shadow-lg transition"
            >
              <Check className="w-4 h-4" />
              <span>Simpan & Tampilkan {items.length} Foto ke Galeri</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};


interface ImageUploaderProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  placeholder?: string;
  showOfficialPreset?: boolean;
  onSelectOfficialPreset?: () => void;
  helpText?: string;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  value,
  onChange,
  label = 'Foto / Gambar',
  placeholder = 'https://...',
  showOfficialPreset = false,
  onSelectOfficialPreset,
  helpText = 'Pilih file dari perangkat atau tempel URL link gambar web.'
}) => {
  const [activeTab, setActiveTab] = useState<'upload' | 'url'>('upload');
  const [isProcessing, setIsProcessing] = useState(false);
  const [imgPreviewError, setImgPreviewError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Resize and convert file to Base64 data URL for efficient storage in localStorage
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Mohon pilih file gambar (JPG, PNG, WebP, GIF).');
      return;
    }

    setIsProcessing(true);
    setImgPreviewError(false);

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        // Create canvas to downscale if image is overly large
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 960;
        const MAX_HEIGHT = 720;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height = Math.round((height * MAX_WIDTH) / width);
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width = Math.round((width * MAX_HEIGHT) / height);
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          // Smooth image scaling
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, 0, 0, width, height);
          // Compress to JPEG with 0.75 quality (crisp and compact ~50-80KB)
          const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.75);
          onChange(compressedDataUrl);
        } else {
          onChange(event.target?.result as string);
        }
        setIsProcessing(false);
      };
      img.onerror = () => {
        onChange(event.target?.result as string);
        setIsProcessing(false);
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleClear = () => {
    onChange('');
    setImgPreviewError(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const isOfficialASN = value === 'official_asn';
  const hasValue = !!value && value.trim().length > 0;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block font-semibold text-slate-700 text-xs">
          {label}
        </label>
        
        {/* Toggle Mode Upload vs URL */}
        <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-[11px]">
          <button
            type="button"
            onClick={() => setActiveTab('upload')}
            className={`px-2 py-0.5 rounded-md font-semibold flex items-center gap-1 transition ${
              activeTab === 'upload'
                ? 'bg-white text-blue-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Upload className="w-3 h-3" />
            <span>Upload File</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('url')}
            className={`px-2 py-0.5 rounded-md font-semibold flex items-center gap-1 transition ${
              activeTab === 'url'
                ? 'bg-white text-blue-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <LinkIcon className="w-3 h-3" />
            <span>URL Web</span>
          </button>
        </div>
      </div>

      {/* Upload Input Area */}
      {activeTab === 'upload' ? (
        <div className="space-y-2">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
            id={`file-upload-${label.replace(/\s+/g, '-').toLowerCase()}`}
          />
          <label
            htmlFor={`file-upload-${label.replace(/\s+/g, '-').toLowerCase()}`}
            className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-slate-300 hover:border-blue-500 bg-slate-50 hover:bg-blue-50/50 rounded-xl cursor-pointer transition group"
          >
            <div className="w-9 h-9 rounded-full bg-blue-100 group-hover:bg-blue-600 text-blue-800 group-hover:text-white flex items-center justify-center mb-1.5 transition">
              {isProcessing ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <Upload className="w-4 h-4" />
              )}
            </div>
            <span className="text-xs font-bold text-slate-800 group-hover:text-blue-900">
              {isProcessing ? 'Memproses Gambar...' : 'Klik untuk Pilih File Gambar dari Komputer / HP'}
            </span>
            <span className="text-[10px] text-slate-400 mt-0.5">
              Mendukung format JPG, PNG, WEBP (Otomatis dioptimasi)
            </span>
          </label>
        </div>
      ) : (
        <div>
          <div className="relative">
            <input
              type="text"
              value={value}
              onChange={(e) => {
                onChange(e.target.value);
                setImgPreviewError(false);
              }}
              placeholder={placeholder}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-mono text-[11px] text-slate-800 focus:bg-white focus:border-blue-600 focus:outline-none transition pr-8"
            />
            {hasValue && (
              <button
                type="button"
                onClick={handleClear}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                title="Hapus URL"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Official ASN Preset Shortcut if applicable */}
      {showOfficialPreset && (
        <div className="flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => {
              if (onSelectOfficialPreset) {
                onSelectOfficialPreset();
              } else {
                onChange('official_asn');
              }
              setImgPreviewError(false);
            }}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border flex items-center gap-1.5 transition ${
              isOfficialASN
                ? 'bg-amber-100 text-amber-900 border-amber-300'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
            }`}
          >
            <Check className={`w-3 h-3 ${isOfficialASN ? 'text-amber-700' : 'text-transparent'}`} />
            <span>Gunakan Foto Resmi ASN (Latar Merah)</span>
          </button>
        </div>
      )}

      {/* Live Preview Box */}
      {hasValue && (
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-lg overflow-hidden bg-slate-200 border border-slate-300 relative shrink-0">
              {isOfficialASN ? (
                <div className="w-full h-full bg-red-700 flex items-center justify-center text-white text-[9px] font-bold text-center p-1">
                  Foto Resmi ASN
                </div>
              ) : imgPreviewError ? (
                <div className="w-full h-full bg-rose-50 text-rose-600 flex flex-col items-center justify-center p-1 text-[8px] text-center">
                  <AlertCircle className="w-4 h-4 mb-0.5" />
                  Gagal Memuat
                </div>
              ) : (
                <img
                  src={value}
                  alt="Pratinjau"
                  className="w-full h-full object-cover"
                  onError={() => setImgPreviewError(true)}
                  referrerPolicy="no-referrer"
                />
              )}
            </div>

            <div className="text-xs">
              <span className="font-bold text-slate-800 flex items-center gap-1">
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span>Foto Siap Dipasang</span>
              </span>
              <p className="text-[10px] text-slate-500 line-clamp-1 max-w-[200px] sm:max-w-xs font-mono">
                {isOfficialASN ? 'Foto Resmi ASN Jawa Timur' : value.startsWith('data:') ? 'File Gambar Lokal (Tersimpan)' : value}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClear}
            className="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold flex items-center gap-1 transition"
            title="Hapus Foto"
          >
            <X className="w-3.5 h-3.5" />
            <span>Hapus</span>
          </button>
        </div>
      )}

      {helpText && !hasValue && (
        <p className="text-[10px] text-slate-400">{helpText}</p>
      )}
    </div>
  );
};
