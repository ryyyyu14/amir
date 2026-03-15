import https from 'https';
import fs from 'fs';

const url = 'https://drive.google.com/uc?export=download&id=1H8qpL-r4VW1dJGKa14KGnV1dzm9_IBgR';
const dest = 'public/human_body.glb';

fs.mkdirSync('public', { recursive: true });

https.get(url, (res) => {
  if (res.statusCode === 302 || res.statusCode === 303) {
    https.get(res.headers.location, (res2) => {
      const file = fs.createWriteStream(dest);
      res2.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log('Download completed');
      });
    });
  } else {
    const file = fs.createWriteStream(dest);
    res.pipe(file);
    file.on('finish', () => {
      file.close();
      console.log('Download completed');
    });
  }
}).on('error', (err) => {
  console.error('Error:', err.message);
});
