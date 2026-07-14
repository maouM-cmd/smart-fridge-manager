interface InventoryItem {
  item: string;
  status: 'success' | 'warning' | 'danger';
  text: string;
}

interface Props {
  inventory: InventoryItem[];
}

export default function InventoryDisplay({ inventory }: Props) {
  const sales = [
    { store: '近所のスーパーA', item: '鶏もも肉', price: '¥88/100g', tag: '最安' },
    { store: '近所のスーパーA', item: '玉ねぎ', price: '¥30/個', tag: '特売' },
  ];

  return (
    <div className="glass-panel" style={{ height: '100%' }}>
      <h2>🔍 在庫 & 特売データ</h2>
      
      <div style={{ marginBottom: '32px' }}>
        <h3 style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
          AI認識された在庫 (賞味期限推測)
        </h3>
        <ul style={{ listStyle: 'none' }}>
          {inventory && inventory.map((inv, idx) => (
            <li key={idx} style={{ 
              display: 'flex', 
              justifyContent: 'space-between',
              padding: '12px 0',
              borderBottom: '1px solid var(--glass-border)'
            }}>
              <span>{inv.item}</span>
              <span style={{ 
                color: `var(--${inv.status}-color)`,
                fontSize: '0.9rem',
                fontWeight: 600
              }}>
                {inv.text}
              </span>
            </li>
          ))}
          {(!inventory || inventory.length === 0) && (
            <li style={{ color: 'var(--text-secondary)' }}>食材が認識されませんでした。</li>
          )}
        </ul>
      </div>

      <div>
        <h3 style={{ fontSize: '1.1rem', color: 'var(--accent-glow)', marginBottom: '16px' }}>
          🌐 今週の特売情報連携
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {sales.map((sale, idx) => (
            <div key={idx} style={{
              background: 'rgba(255,255,255,0.05)',
              padding: '12px',
              borderRadius: '8px',
              borderLeft: '4px solid var(--accent-glow)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ fontWeight: 'bold' }}>{sale.item}</span>
                <span style={{ color: 'var(--warning-color)', fontWeight: 'bold' }}>{sale.price}</span>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {sale.store} - <span style={{ color: 'var(--accent-secondary)' }}>{sale.tag}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
