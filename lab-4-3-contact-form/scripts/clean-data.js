const fs = require('fs');
const path = require('path');

['contacts.json','feedback.json'].forEach(file=>{
  const p = path.join(__dirname, '../data', file);
  fs.writeFileSync(p, '[]');
  console.log('Reset', p);
});
