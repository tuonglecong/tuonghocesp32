const fs=require('fs');
const dir='C:\\Users\\Admin\\OneDrive\\Documents\\PlatformIO\\Projects\\wweb thu\\';
const files={
  CUR: dir+'index.html',
  BEFORE_LAB_FIX: dir+'index.html.backup_before_lab_fix',
  BAK: dir+'_backup-web-2026-11-15_2200\\index.html',
};
function norm(s){return s.replace(/rgba?\([^)]*\)/g,'COLOR').replace(/#[0-9a-fA-F]{3,8}\b/g,'COLOR').replace(/\s+/g,' ').trim();}
for(const [k,p] of Object.entries(files)){
  const t=fs.readFileSync(p,'utf8');
  console.log(k+' bytes='+t.length+' lines='+t.split('\n').length);
  console.log('  e.repo?='+(t.match(/e\.repo \?/g)||[]).length+' | Nguồn GitHub='+(t.match(/Nguồn GitHub/g)||[]).length+' | repo-badge-card='+(t.match(/repo-badge-card/g)||[]).length+' | lab-sidebar='+(t.match(/lab-sidebar/g)||[]).length+' | lab-top-tabs='+(t.match(/lab-top-tabs/g)||[]).length+' | class="hero"='+(t.match(/class="hero"/g)||[]).length+' | scene='+(t.match(/\bscene\s*:/g)||[]).length+' | github='+(t.match(/github\.com/g)||[]).length);
}
// Compare BEFORE_LAB_FIX lab section with BAK (normalized)
function seg(t,s,e){const i=t.indexOf(s);if(i<0)return [];const j=t.indexOf(e,i+s.length);if(j<0)return [];return t.slice(i,j).split('\n').map(norm).filter(Boolean);}
const a=seg(fs.readFileSync(files.BEFORE_LAB_FIX,'utf8'),'var LAB_TOPICS = [','/* LAB-TOPICS-EXT-END */');
const b=seg(fs.readFileSync(files.BAK,'utf8'),'var LAB_TOPICS = [','/* LAB-TOPICS-EXT-END */');
const A=new Set(a),B=new Set(b);
console.log('LAB_TOPICS BEFORE_LAB_FIX vs BAK: onlyInBefore='+a.filter(x=>!B.has(x)).length+' onlyInBak='+b.filter(x=>!A.has(x)).length);
b.filter(x=>!A.has(x)).slice(0,15).forEach(x=>console.log('  [BAK ONLY] '+x.slice(0,200)));
