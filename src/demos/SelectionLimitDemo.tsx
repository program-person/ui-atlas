import { useState } from 'react';
import type { Settings } from '../types.ts';
import '../styles/expansion-flow-demos.css';

const ITEMS = ['朝', '昼', '夕方', '夜', '深夜'];

export function SelectionLimitDemo({ settings }: { settings: Settings }) {
  const [selected, setSelected] = useState<string[]>([]);
  const [message, setMessage] = useState('');
  const max = settings.mode === 'three' ? 3 : 2;
  const full = selected.length >= max;
  const toggle = (item: string) => {
    if (selected.includes(item)) { setSelected(selected.filter((value) => value !== item)); setMessage(''); return; }
    if (full) { setMessage(`上限の${max}件に達しています。先にほかの項目を外してください。`); return; }
    setSelected([...selected, item]); setMessage('');
  };
  return <div className="exflow-demo"><h1>選択数の上限</h1><p>選択できる項目数を制限し、残りを示す。</p>
    <fieldset><legend>項目を選択（最大{max}件）</legend>{ITEMS.map((item) => <label key={item}><input type="checkbox" checked={selected.includes(item)} disabled={settings.limitBehavior === 'disable' && full && !selected.includes(item)} onChange={() => toggle(item)} />{item}</label>)}</fieldset>
    <p role="status">{selected.length} / {max} 件（残り {max - selected.length} 件）</p>
    {settings.limitBehavior === 'disable' && full && <p>上限に達したため、未選択の項目は選べません。</p>}
    {message && <p role="alert">{message}</p>}
  </div>;
}
