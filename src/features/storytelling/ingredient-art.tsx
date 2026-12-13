import type { CSSProperties } from "react";
type Motif = "olive" | "butter" | "petal" | "grain";
const positions = [
  [16,28,-24,1.1],[78,16,25,.8],[85,59,38,1.2],[12,76,-25,.8],[67,83,25,.7],[32,12,-35,.55]
] as const;

function Shape({motif}:{motif:Motif}) {
  switch(motif) {
    case "olive": return <><ellipse cx="44" cy="49" rx="24" ry="18" fill="#79914b"/><ellipse cx="36" cy="43" rx="11" ry="5" fill="#bac78a" opacity=".8"/><path d="M58 44Q73 10 94 18Q83 42 58 44" fill="#a2b56a"/><path d="M60 44L89 21" stroke="#435c2f" strokeWidth="2"/></>;
    case "butter": return <><path d="M17 34L52 16L87 32L52 52Z" fill="#ffe3a0"/><path d="M17 34L52 52V85L17 67Z" fill="#d9a64f"/><path d="M52 52L87 32V65L52 85Z" fill="#f4c66b"/></>;
    case "petal": return <><path d="M50 50Q-8 40 19 14Q43 4 50 50Q65 -6 86 16Q103 40 50 50Q103 64 78 87Q55 100 50 50Q33 101 12 78Q-3 57 50 50" fill="#ebd899"/><circle cx="50" cy="50" r="12" fill="#c29c48"/></>;
    case "grain": return <><path d="M22 91Q50 48 77 8" stroke="#dbc58a" strokeWidth="3" fill="none"/>{[0,1,2,3].map(i=><g key={i} transform={`translate(${34+i*10} ${75-i*16})`}><ellipse rx="7" ry="15" transform="rotate(-46)" fill="#e6cc92"/><ellipse cx="14" cy="5" rx="7" ry="15" transform="rotate(44 14 5)" fill="#cfa970"/></g>)}</>;
  }
}
export function IngredientArt({motif}:{motif:Motif}) {
  return <div className="ingredient-art" aria-hidden="true">
    {positions.map(([x,y,angle,scale],i)=><span key={i} className="ingredient-piece" style={{left:`${x}%`,top:`${y}%`,transform:`translate(-50%,-50%) rotate(${angle}deg) scale(${scale})`,"--piece-offset":`${i*7}px`} as CSSProperties}>
      <svg viewBox="0 0 100 100" fill="none"><Shape motif={motif}/></svg>
    </span>)}
  </div>;
}
