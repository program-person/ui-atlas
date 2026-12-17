import { useLayoutEffect, useRef, useState } from 'react';
import type { Settings } from '../types.ts';

const FONT = 'Calibri, system-ui, sans-serif';

export function TabularNumbersDemo({ settings }: { settings: Settings }) {
  const [large, setLarge] = useState(false);
  const [differs, setDiffers] = useState<boolean | null>(null);
  const tabularProbe = useRef<HTMLSpanElement>(null);
  const proportionalProbe = useRef<HTMLSpanElement>(null);
  const numeric = settings.mode === 'tabular' ? 'tabular-nums' : 'proportional-nums';
  useLayoutEffect(() => {
    const tabular = tabularProbe.current?.getBoundingClientRect().width ?? 0;
    const proportional = proportionalProbe.current?.getBoundingClientRect().width ?? 0;
    setDiffers(Math.abs(tabular - proportional) > 0.5);
  }, []);
  const probeStyle = { position: 'absolute', visibility: 'hidden', whiteSpace: 'nowrap', fontSize: 38, fontFamily: FONT } as const;
  return <div className="growth2-demo"><h1>数字の幅を揃える</h1><button onClick={() => setLarge((value) => !value)}>数値を切り替える</button>
    <div className="g2-panel" style={{ fontFamily: FONT, fontVariantNumeric: numeric }}>
      <output role="status" style={{ display: 'block', fontSize: 38 }}>{large ? '88,888' : '11,111'}</output>
      <div aria-label="桁の比較" style={{ fontSize: 24, lineHeight: 1.3, marginTop: 12 }}><div>111,111</div><div>888,888</div></div>
      <p>{settings.mode === 'tabular' ? '等幅の数字：1と8が同じ幅になり、行の右端が揃います。' : '比例幅の数字：1が細くなり、行の右端がずれます。'}</p>
      <p>{differs === false ? 'このフォントでは2つの指定で数字の幅が変わらないため、見た目の差は出ません。' : 'フォントの対応によって見た目が変わります。'}</p>
    </div>
    <span ref={tabularProbe} aria-hidden="true" style={{ ...probeStyle, fontVariantNumeric: 'tabular-nums' }}>111,111</span>
    <span ref={proportionalProbe} aria-hidden="true" style={{ ...probeStyle, fontVariantNumeric: 'proportional-nums' }}>111,111</span>
  </div>;
}
