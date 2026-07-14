import { GoogleGenerativeAI } from '@google/generative-ai';

// APIキーの取得
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
if (!apiKey) {
  console.warn('VITE_GEMINI_API_KEY is not set in .env.local');
}

const genAI = new GoogleGenerativeAI(apiKey || '');

export interface AIAnalysisResult {
  inventory: Array<{ item: string; status: 'success' | 'warning' | 'danger'; text: string }>;
  plan: Array<{ day: string; menu: string; source: string }>;
  shoppingList: Array<{ category: string; items: string[] }>;
}

export async function analyzeFridgeImage(base64Image: string): Promise<AIAnalysisResult> {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // base64のヘッダ "data:image/jpeg;base64," を除去
    const base64Data = base64Image.split(',')[1];
    const mimeType = base64Image.split(';')[0].split(':')[1];

    const prompt = `
あなたは優秀な専属シェフであり、プロジェクトマネージャーです。
この冷蔵庫の画像から、中に入っている食材を特定し、以下の形式のJSONで返答してください。
JSON以外のテキスト（マークダウンのバッククォートなど）は一切含めないでください。純粋なJSONオブジェクトのみを出力してください。

要件:
1. inventory: 画像から認識できた主要な食材と、その賞味期限の推測（statusは "success", "warning", "danger" のいずれか。textは "余裕あり", "残り1日", "今日まで" など）。
2. plan: 認識した食材を優先的に消費するような、現実的で美味しい3日間の献立（dayは "月", "火", "水" のような形式）。
3. shoppingList: この献立を作るために足りないと思われる食材の買い物リスト（スーパーの売り場カテゴリごとに分類）。

出力形式の例:
{
  "inventory": [
    { "item": "豚バラ肉", "status": "warning", "text": "残り1日" }
  ],
  "plan": [
    { "day": "1日目", "menu": "豚バラとキャベツの炒め", "source": "在庫消費" }
  ],
  "shoppingList": [
    { "category": "野菜コーナー", "items": ["キャベツ"] }
  ]
}
`;

    const imagePart = {
      inlineData: {
        data: base64Data,
        mimeType: mimeType
      }
    };

    const result = await model.generateContent([prompt, imagePart]);
    const response = await result.response;
    let text = response.text();
    
    // Markdownのコードブロックを削除してパースする
    text = text.replace(/```json/g, '').replace(/```/g, '').trim();
    
    const data: AIAnalysisResult = JSON.parse(text);
    return data;
    
  } catch (error) {
    console.error('Error analyzing image with Gemini:', error);
    throw error;
  }
}
