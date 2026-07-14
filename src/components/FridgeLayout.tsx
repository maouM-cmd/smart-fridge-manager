export default function FridgeLayout() {
  return (
    <div className="glass-panel">
      <h2>🧊 冷蔵庫・最適配置レイアウト</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
        賞味期限と取り出しやすさを考慮したAIの配置提案です。
      </p>

      <div style={{ 
        display: 'flex', 
        gap: '16px',
        background: 'rgba(0,0,0,0.3)',
        padding: '24px',
        borderRadius: '12px',
        border: '1px solid var(--glass-border)'
      }}>
        <div style={{ flex: 1, border: '1px solid var(--glass-border)', borderRadius: '8px', padding: '16px' }}>
          <h4 style={{ textAlign: 'center', marginBottom: '12px', color: 'var(--accent-glow)' }}>上段 (保存用)</h4>
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '4px', textAlign: 'center', fontSize: '0.9rem' }}>
            作り置きコンテナ<br/><span style={{color: 'var(--text-secondary)'}}>(週末作成済)</span>
          </div>
        </div>
        
        <div style={{ flex: 1, border: '1px dashed var(--danger-color)', borderRadius: '8px', padding: '16px', background: 'rgba(239, 68, 68, 0.05)' }}>
          <h4 style={{ textAlign: 'center', marginBottom: '12px', color: 'var(--danger-color)' }}>中段 (優先消費)</h4>
          <div style={{ background: 'rgba(239, 68, 68, 0.1)', padding: '12px', borderRadius: '4px', textAlign: 'center', fontSize: '0.9rem', marginBottom: '8px' }}>
            卵 (期限今日まで)
          </div>
          <div style={{ background: 'rgba(245, 158, 11, 0.1)', padding: '12px', borderRadius: '4px', textAlign: 'center', fontSize: '0.9rem' }}>
            豚バラ肉 (明日まで)
          </div>
        </div>

        <div style={{ flex: 1, border: '1px solid var(--glass-border)', borderRadius: '8px', padding: '16px' }}>
          <h4 style={{ textAlign: 'center', marginBottom: '12px', color: 'var(--success-color)' }}>野菜室 (手前)</h4>
          <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '12px', borderRadius: '4px', textAlign: 'center', fontSize: '0.9rem' }}>
            使いかけのキャベツ
          </div>
        </div>
      </div>
    </div>
  );
}
