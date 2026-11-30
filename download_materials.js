const https = require('https');
const fs = require('fs');

const files = [
  { id: '1hr4vA6m4kro5BnV95B_Z1u65yeNsGcjOwBGo7pwhRp4', name: '12_CTMH_CD_TAM_LY_KHACH_HANG.txt', type: 'doc' },
  { id: '1ii4HyO6SXDR9YAygBpdYs7DrOi3TpCEoMonqdz2Sg3w', name: '0101000776_TAMLYHOCQUANLY.txt', type: 'doc' },
  { id: '12ATwcc9koGYO5z8NhuSqklyNg-sJqmBGBtAkNH-xSzA', name: '010100120601_TLHDC_KHGD.csv', type: 'sheet' },
  { id: '1_8CsvJmsrDQ1pvQkGZSH8sqJpIOv1Y67RVSYo7KSsmo', name: 'MH27_DAO_DUC_KD_VA_VHDN.txt', type: 'doc' },
  { id: '1d1Ed4QXvAoQbFCmy7_NyJs1IUXvBLLeQ', name: 'MH32_TAMLYHOCQUANLY.pdf', type: 'file' }
];

function downloadFile(url, dest, callback) {
  https.get(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
    }
  }, (res) => {
    if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
      return downloadFile(res.headers.location, dest, callback);
    }
    if (res.statusCode !== 200) {
      console.error(`Failed to download ${dest}: status code ${res.statusCode}`);
      return callback && callback(new Error(`Status ${res.statusCode}`));
    }
    const file = fs.createWriteStream(dest);
    res.pipe(file);
    file.on('finish', () => {
      file.close(() => {
        console.log(`Downloaded ${dest} successfully (size: ${fs.statSync(dest).size} bytes)`);
        callback && callback(null);
      });
    });
  }).on('error', (err) => {
    console.error(`Error downloading ${dest}:`, err.message);
    callback && callback(err);
  });
}

let idx = 0;
function next() {
  if (idx >= files.length) {
    console.log('All downloads finished!');
    return;
  }
  const f = files[idx++];
  let url = '';
  if (f.type === 'doc') {
    url = `https://docs.google.com/document/d/${f.id}/export?format=txt`;
  } else if (f.type === 'sheet') {
    url = `https://docs.google.com/spreadsheets/d/${f.id}/export?format=csv`;
  } else {
    url = `https://drive.google.com/uc?export=download&id=${f.id}`;
  }
  console.log(`Starting download for ${f.name} from ${url}...`);
  downloadFile(url, f.name, () => {
    next();
  });
}

next();
