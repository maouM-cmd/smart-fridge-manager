interface PlanItem {
  day: string;
  menu: string;
  source: string;
}

interface ShoppingListItem {
  category: string;
  items: string[];
}

interface Props {
  plan: PlanItem[];
  shoppingList: ShoppingListItem[];
}

export default function MealPlanner({ plan, shoppingList }: Props) {
  return (
    <div className="glass-panel" style={{ marginBottom: '24px' }}>
      <h2>🧠 AI 献立アルゴリズム & 買い物リスト</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginTop: '20px' }}>
        
        {/* 献立提案 */}
        <div>
          <h3 style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
            最適化された3日間の献立
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {plan && plan.map((p, idx) => (
              <div key={idx} style={{
                background: 'rgba(0,0,0,0.2)',
                padding: '12px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px'
              }}>
                <div style={{
                  background: 'var(--accent-secondary)',
                  color: 'white',
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  flexShrink: 0
                }}>
                  {p.day}
                </div>
                <div>
                  <div style={{ fontWeight: 600 }}>{p.menu}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--accent-glow)', marginTop: '4px' }}>
                    {p.source}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 買い物リスト */}
        <div>
          <h3 style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
            動線最適化・買い物リスト
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {shoppingList && shoppingList.map((list, idx) => (
              <div key={idx}>
                <div style={{ fontSize: '0.9rem', color: 'var(--accent-secondary)', marginBottom: '8px' }}>
                  {list.category}
                </div>
                <ul style={{ listStyle: 'none', paddingLeft: '8px' }}>
                  {list.items.map((item, i) => (
                    <li key={i} style={{ 
                      padding: '4px 0',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}>
                      <div style={{ width: '16px', height: '16px', border: '1px solid var(--text-secondary)', borderRadius: '4px' }}></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
