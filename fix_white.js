const fs = require('fs');
const path = require('path');

const eventPages = [
  'src/app/events/codex/page.tsx',
  'src/app/events/food-fiesta/page.tsx',
  'src/app/events/kridaashakti/page.tsx',
  'src/app/events/nirvana/page.tsx',
  'src/app/events/pratibimba/page.tsx',
  'src/app/events/samvid/page.tsx',
  'src/app/student-portal/page.tsx',
  'src/app/admin/page.tsx'
];

eventPages.forEach(file => {
  const filePath = path.join('/Users/pradhyumnasg/Developer/Portal', file);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Replace translucent white backgrounds with peach
    content = content.replace(/bg-white\/95/g, 'bg-[#FFE5B4]/95');
    content = content.replace(/bg-white\/80/g, 'bg-[#FFE5B4]/80');
    content = content.replace(/bg-white\/90/g, 'bg-[#FFE5B4]/90');
    content = content.replace(/bg-white\/40/g, 'bg-[#FFE5B4]/40');
    content = content.replace(/bg-white\/20/g, 'bg-[#FFE5B4]/20');
    content = content.replace(/bg-white\/10/g, 'bg-[#FFE5B4]/10');
    
    fs.writeFileSync(filePath, content);
    console.log(`Updated ${file}`);
  }
});
