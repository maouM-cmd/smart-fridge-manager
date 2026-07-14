import { useRef } from 'react';

interface Props {
  onScan: (base64Image: string) => void;
  isScanning: boolean;
}

export default function ImageUploader({ onScan, isScanning }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      onScan(base64String);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="glass-panel" style={{ textAlign: 'center', padding: '60px 20px' }}>
      <h2>冷蔵庫をスキャンする</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>
        スマホで撮った冷蔵庫の中身の写真をドラッグ＆ドロップするか、ファイルを選択してください。
      </p>
      
      <input 
        type="file" 
        accept="image/*" 
        style={{ display: 'none' }} 
        ref={fileInputRef}
        onChange={handleFileChange}
      />

      <div 
        style={{
          border: '2px dashed var(--accent-secondary)',
          borderRadius: '12px',
          padding: '60px 20px',
          backgroundColor: isScanning ? 'rgba(56, 189, 248, 0.1)' : 'transparent',
          transition: 'all 0.3s ease',
          animation: isScanning ? 'pulseGlow 2s infinite' : 'none',
          cursor: isScanning ? 'wait' : 'pointer'
        }}
        onClick={() => !isScanning && fileInputRef.current?.click()}
      >
        {isScanning ? (
          <div>
            <h3 style={{ color: 'var(--accent-glow)' }}>Gemini Vision Analyzing...</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>
              食材の認識、賞味期限の推定、特売情報のフェッチを実行中...
            </p>
          </div>
        ) : (
          <div>
            <h3 style={{ color: 'var(--text-primary)' }}>クリックして写真をアップロード</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>
              本物のGemini APIが画像を解析します。
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
