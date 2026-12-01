import fs from 'fs';
let c = fs.readFileSync('src/client/game.tsx', 'utf8');

// 1. Remove any auto-advance setTimeout that spawns balls/levels automatically after winning
c = c.replace(/setTimeout\(\(\) => \{\s*setLvlIdx\(prev => \{ const nxt = \(prev \+ 1\) % 21; resetLevel\(nxt\); return nxt; \}\);\s*\}, \d+\);/g, '');

// 2. Hide BOTH the launched ball AND the target orb (`lvl.tx, lvl.ty` / `t.x, t.y`) when hit!
c = c.replace(
  'triggerStadiumWin();',
  's.px = -999; s.py = -999; s.vx = 0; s.vy = 0; if (typeof lvl !== "undefined") { lvl.tx = -999; lvl.ty = -999; } triggerStadiumWin();'
);

// 3. Ensure SUBREDDIT TUG-OF-WAR bar sits right beneath Redis Rank & Flex (no bottom gap)
c = c.replace(
  /position:"fixed",bottom:\d+,left:"50%",transform:"translateX\(-50%\)",width:34\d,background:"#0f172a",border:"1px solid #475569",borderRadius:12,padding:"6px 10px",zIndex:\d+/,
  'width:342,margin:"6px auto 0 auto",background:"#0f172a",border:"1px solid #f59e0b",borderRadius:12,padding:"6px 10px",position:"relative",zIndex:9999'
);

fs.writeFileSync('src/client/game.tsx', c);
console.log('FIXED_ALL_3_CLEANLY!');
