'use client';

import { useState } from 'react';

const sample = [[' name ', 'score'], [' Ada ', ' 82 '], ['Ada', '82'], [' Lin ', '91']];
export function CsvDemo() {
  const [trim, setTrim] = useState(false);
  const [dedupe, setDedupe] = useState(false);
  const rows = sample.map(row => row.map(cell => trim ? cell.trim() : cell));
  const data = rows.slice(1);
  const output = dedupe ? data.filter((row,index) => data.findIndex(r => JSON.stringify(r) === JSON.stringify(row)) === index) : data;
  return <div className="flow-board"><span className="eyebrow">ILLUSTRATIVE SAMPLE</span>
    <label><input type="checkbox" checked={trim} onChange={e=>setTrim(e.target.checked)} /> Trim whitespace</label>
    <label><input type="checkbox" checked={dedupe} onChange={e=>setDedupe(e.target.checked)} /> Remove duplicate rows</label>
    <pre>{[rows[0],...output].map(row=>row.join(',')).join('\n')}</pre>
    <p>{output.length} data rows</p>
  </div>;
}
