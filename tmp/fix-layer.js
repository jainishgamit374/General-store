import fs from 'fs';
import path from 'path';

const cssPath = path.join(process.cwd(), 'src/index.css');
let css = fs.readFileSync(cssPath, 'utf8');

// The RESET & BASE section starts here
const baseStartMarker = `/* ═══════════════════════════════════════════\n   RESET & BASE`;
const layoutStartMarker = `/* ═══════════════════════════════════════════\n   LAYOUT SYSTEM`;

if (css.includes(baseStartMarker) && !css.includes(`@layer base {\n${baseStartMarker}`)) {
  // We need to wrap everything from RESET & BASE to LAYOUT SYSTEM in @layer base { }
  // And from LAYOUT SYSTEM to the end in @layer components { }
  
  const baseIndex = css.indexOf(baseStartMarker);
  const layoutIndex = css.indexOf(layoutStartMarker);
  
  if (baseIndex !== -1 && layoutIndex !== -1) {
    const beforeBase = css.substring(0, baseIndex);
    const baseContent = css.substring(baseIndex, layoutIndex);
    const layoutContent = css.substring(layoutIndex);
    
    // Create new CSS string
    const newCss = `${beforeBase}@layer base {\n${baseContent}\n}\n\n@layer components {\n${layoutContent}\n}\n`;
    
    fs.writeFileSync(cssPath, newCss, 'utf8');
    console.log("Successfully wrapped unlayered CSS in @layer blocks.");
  } else {
    console.log("Markers not found correctly.");
  }
} else {
  console.log("CSS already layered or markers missing.");
}
