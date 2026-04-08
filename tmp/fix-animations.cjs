const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

function optimizeAnimations() {
  const dir = path.join(__dirname, '../src');
  
  walkDir(dir, function(filePath) {
    if (filePath.endsWith('.jsx')) {
      let content = fs.readFileSync(filePath, 'utf8');
      let originalContent = content;
      
      // reduce y displacement
      content = content.replace(/y:\s*40/g, 'y: 15');
      content = content.replace(/y:\s*30/g, 'y: 12');
      content = content.replace(/y:\s*20/g, 'y: 10');
      
      // reduce x displacement
      content = content.replace(/x:\s*40/g, 'x: 15');
      content = content.replace(/x:\s*(-40)/g, 'x: -15');
      content = content.replace(/x:\s*30/g, 'x: 12');
      content = content.replace(/x:\s*(-30)/g, 'x: -12');
      content = content.replace(/x:\s*20/g, 'x: 10');
      content = content.replace(/x:\s*(-20)/g, 'x: -10');
      
      // speed up duration
      content = content.replace(/duration:\s*1(\.0)?/g, 'duration: 0.6');
      content = content.replace(/duration:\s*0\.8/g, 'duration: 0.5');
      content = content.replace(/duration:\s*0\.6/g, 'duration: 0.4');
      
      // reduce delays slightly to speed up staggering
      content = content.replace(/delay:\s*index\s*\*\s*0\.15/g, 'delay: index * 0.08');
      content = content.replace(/delay:\s*index\s*\*\s*0\.1/g, 'delay: index * 0.05');
      
      if (content !== originalContent) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log('Optimized:', filePath);
      }
    }
  });
}

optimizeAnimations();
