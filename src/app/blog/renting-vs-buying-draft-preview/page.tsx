import type { Metadata } from 'next';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import styles from '../editorial.module.css';

export const metadata: Metadata = {
  title: 'Renting or buying | Editorial review | The Pelham Group NW',
  robots: { index: false, follow: false },
};

// Editorial review only. This route returns 404 in production.
export const dynamic = 'force-static';

function inline(s: string): ReactNode {
  return s.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**')
      ? <strong key={i}>{part.slice(2, -2)}</strong>
      : part.startsWith('*') && part.endsWith('*')
        ? <em key={i}>{part.slice(1, -1)}</em>
        : part
  );
}

function renderCopy(body: string) {
  const sections = body.trim().split(/\n\s*\n/);
  return sections.map((section, i) => {
    const lines = section.split('\n');
    if (section.startsWith('### ')) return <h3 key={i}>{section.slice(4)}</h3>;
    if (section.startsWith('## ')) return <h2 key={i}>{section.slice(3)}</h2>;
    if (section.startsWith('# ')) return null;
    if (section.startsWith('[INSERT APPROVED BUYERS')) return (
      <figure key={i} style={{ background: '#f2efe9', border: '1px solid #d6cfc2', borderRadius: 6, padding: '56px 24px', textAlign: 'center', margin: '24px 0' }}>
        <figcaption>Buyer photo to be added after house numbers are removed.</figcaption>
      </figure>
    );
    if (lines.every(line => line.startsWith('|'))) {
      const rows = lines.map(line => line.slice(1, -1).split('|').map(cell => cell.trim()));
      return <div key={i} style={{overflowX: 'auto', margin: '1.5rem 0'}}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '1rem', minWidth: 350 }}>
          <thead><tr>{rows[0].map((cell,j)=><th key={j} style={{textAlign:'left', background:'#e9ede7', padding:10}}>{inline(cell)}</th>)}</tr></thead>
          <tbody>{rows.slice(2).map((row,j)=><tr key={j}>{row.map((cell,k)=><td key={k} style={{padding:10,borderBottom:'1px solid #deded8'}}>{inline(cell)}</td>)}</tr>)}</tbody>
        </table>
      </div>;
    }
    if (lines.every(line => line.startsWith('>'))) return <blockquote key={i} style={{borderLeft:'3px solid var(--color-forest)',padding:'8px 0 8px 20px',margin:'20px 0',whiteSpace:'pre-line'}}>{lines.map(line => line.replace(/^> ?/, '')).join('\n')}</blockquote>;
    if (lines.every(line => line.startsWith('- '))) return <ul key={i}>{lines.map((line,j)=><li key={j}>{inline(line.slice(2))}</li>)}</ul>;
    return <p key={i}>{inline(section)}</p>;
  });
}

export default function EditorialPreview() {
  if (process.env.VERCEL_ENV !== 'preview' && process.env.NODE_ENV !== 'development') notFound();
  const markdown = readFileSync(join(process.cwd(), 'blog-posts/drafts/renting-vs-buying-a-home-town-wa.md'), 'utf8');
  const body = markdown.replace(/^---\n[\s\S]*?\n---\n/, '').split('\n---\n')[0];
  const title = body.match(/^# (.+)$/m)?.[1] ?? 'Should I Keep Renting or Buy a Home?';
  const checklist = markdown.split("**Kim's pre-publication checklist**")[1]?.trim();
  return (
    <main style={{ background: '#fff', minHeight: '100vh', padding: '30px 20px 70px' }}>
      <div style={{maxWidth:800,margin:'0 auto'}}>
        <header style={{borderBottom:'1px solid #deded8',paddingBottom:20,marginBottom:32}}>
          <p style={{color:'var(--color-forest)',fontWeight:600,marginBottom:10}}>The Pelham Group NW</p>
          <p style={{fontSize:14,marginBottom:20}}>Editorial review only · Unpublished · Bracketed details await confirmation</p>
          <h1 style={{ fontFamily:'var(--font-heading)',fontSize:'clamp(2rem,5vw,3.4rem)',lineHeight:1.13,color:'var(--color-forest)',fontWeight:400 }}>{title}</h1>
        </header>
        <article className={styles.copy}>{renderCopy(body)}</article>
        {checklist && <aside style={{borderTop:'1px solid #deded8',marginTop:40,paddingTop:24}}>
          <h2 style={{fontSize:22,marginBottom:12}}>Kim's editorial checklist (not for publication)</h2>
          <ul style={{listStyle:'none',padding:0}}>{checklist.split('\n').filter(line=>line.startsWith('- [')).map((line,i)=> <li key={i} style={{padding:'7px 0'}}>{line.startsWith('- [x]') ? '✓ ' : '○ '}{line.slice(6)}</li>)}</ul>
        </aside>}
      </div>
    </main>
  );
}
