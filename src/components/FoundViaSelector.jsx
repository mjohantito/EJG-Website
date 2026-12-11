/* "Tau EJG dari mana?" — optional question on the feedback forms.
   Answers are saved in feedback.found_via so admin can see which
   platform brings guests in. */

export const FOUND_VIA_OPTIONS = [
  'TikTok',
  'Instagram',
  'Google',
  'Teman / keluarga',
  'Udah pernah ikut EJG',
  'Lainnya',
];

/* Turn the form state into the value stored in Supabase.
   "Lainnya" + text → "Lainnya: <text>". Nothing picked → null. */
export function foundViaValue(choice, other) {
  if (!choice) return null;
  if (choice === 'Lainnya') {
    const txt = (other || '').trim();
    return txt ? `Lainnya: ${txt}` : 'Lainnya';
  }
  return choice;
}

/* Insert into feedback; if the found_via column doesn't exist yet
   (SQL not run), retry without it so guests never get an error. */
export async function insertFeedback(supabase, row) {
  let res = await supabase.from('feedback').insert(row);
  if (res.error && 'found_via' in row && /found_via/i.test(res.error.message || '')) {
    const { found_via, ...rest } = row; // eslint-disable-line no-unused-vars
    res = await supabase.from('feedback').insert(rest);
  }
  return res;
}

export default function FoundViaSelector({ value, other, onChange, onOtherChange }) {
  return (
    <div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 4 }}>
        {FOUND_VIA_OPTIONS.map(opt => {
          const selected = value === opt;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onChange(selected ? '' : opt)}
              style={{
                padding: '8px 14px', borderRadius: 999, cursor: 'pointer', fontSize: 13,
                border: selected ? '2px solid var(--ejg-ink)' : '1.5px solid var(--border)',
                background: selected ? 'var(--ejg-ink)' : 'transparent',
                color: selected ? 'var(--ejg-matahari)' : 'var(--fg-2)',
                fontFamily: 'var(--font-display)', fontWeight: 700,
                transition: 'all 140ms ease',
              }}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {value === 'Lainnya' && (
        <input
          value={other}
          onChange={e => onOtherChange(e.target.value)}
          placeholder="Dari mana tuh? (misal: YouTube, event, kantor…)"
          style={{ marginTop: 10 }}
        />
      )}
    </div>
  );
}
