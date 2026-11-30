const fs = require('fs');

console.log('=== TAM LY KHACH HANG CHAPTERS ===');
const tlkh = fs.readFileSync('12_CTMH_CD_TAM_LY_KHACH_HANG.txt', 'utf8');
const tlkhMatches = tlkh.match(/(Chương\s+\d+[:\s\w\d\-\u00C0-\u1EFF]+)/gi);
console.log(tlkhMatches);

console.log('=== TAM LY HOC QUAN LY CHAPTERS ===');
const tlhql = fs.readFileSync('0101000776_TAMLYHOCQUANLY.txt', 'utf8');
const tlhqlMatches = tlhql.match(/(CHƯƠNG\s+\d+[:\s\w\d\-\u00C0-\u1EFF]+)/gi);
console.log([...new Set(tlhqlMatches)].slice(0, 15));

console.log('=== TAM LY HOC DAI CUONG CHAPTERS ===');
const tlhdc = fs.readFileSync('010100120601_TLHDC_KHGD.csv', 'utf8');
const tlhdcMatches = tlhdc.match(/(Chương\s+\d+[:\s\w\d\-\u00C0-\u1EFF]+)/gi);
console.log([...new Set(tlhdcMatches)]);

console.log('=== DAO DUC KD VA VHDN CHAPTERS ===');
const ddkd = fs.readFileSync('MH27_DAO_DUC_KD_VA_VHDN.txt', 'utf8');
const ddkdMatches = ddkd.match(/(CHƯƠNG\s+\d+[:\s\w\d\-\u00C0-\u1EFF]+)/gi);
console.log([...new Set(ddkdMatches)].slice(0, 15));
