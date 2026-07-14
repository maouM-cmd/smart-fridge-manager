import { useRef, useState } from 'react';
import './index.css';
import ImageUploader from './components/ImageUploader';
import InventoryDisplay from './components/InventoryDisplay';
import MealPlanner from './components/MealPlanner';
import FridgeLayout from './components/FridgeLayout';
import { analyzeFridgeImage } from './services/gemini';
import type { AIAnalysisResult } from './services/gemini';

function App() {
  const [isScanned, setIsScanned] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AIAnalysisResult | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const handleScan = async (base64Image: string) => {
    setIsScanning(true);
    setPreviewImage(base64Image);
    try {
      // Gemini APIの呼び出し
      const result = await analyzeFridgeImage(base64Image);
      setAnalysisResult(result);
      setIsScanned(true);
    } catch (error) {
      console.error('Scan failed:', error);
      alert('AIの解析に失敗しました。コンソールを確認してください。');
    } finally {
      setIsScanning(false);
    }
  };

  const handleReset = () => {
    setIsScanned(false);
    setAnalysisResult(null);
    setPreviewImage(null);
  };

  return (
    <div className="app-container">
      <header className="animate-fade-in">
        <h1>SmartFridge Co-founder</h1>
        <p className="subtitle">ただの冷蔵庫を、最強の専属シェフに。</p>
      </header>

      {!isScanned ? (
        <div className="dashboard-grid animate-fade-in">
          <div className="col-span-12">
            <ImageUploader onScan={handleScan} isScanning={isScanning} />
          </div>
        </div>
      ) : (
        <div className="dashboard-grid animate-fade-in" style={{ animationDelay: '0.2s' }}>
          {/* 左カラム: 画像プレビューと在庫 */}
          <div className="col-span-4">
            <div className="glass-panel" style={{ marginBottom: '24px', textAlign: 'center' }}>
              {previewImage && (
                <img 
                  src={previewImage} 
                  alt="Scanned Fridge" 
                  style={{ width: '100%', borderRadius: '8px', marginBottom: '16px' }} 
                />
              )}
              <button className="btn" onClick={handleReset} style={{ width: '100%' }}>
                もう一度スキャンする
              </button>
            </div>
            {analysisResult && <InventoryDisplay inventory={analysisResult.inventory} />}
          </div>

          {/* 中央・右カラム: 献立、買い物リスト、レイアウト */}
          <div className="col-span-8 dashboard-grid" style={{ marginTop: 0 }}>
            <div className="col-span-12">
              {analysisResult && (
                <MealPlanner plan={analysisResult.plan} shoppingList={analysisResult.shoppingList} />
              )}
            </div>
            <div className="col-span-12">
              <FridgeLayout />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
