const https = require('https');
const pdf = require('pdf-parse');

const urls = [
  "https://ugc.production.linktr.ee/c519a751-7532-47d5-850e-9f3cc419d1df_A-la-carte-20.04-INDsgn.pdf",
  "https://ugc.production.linktr.ee/160d650b-2b77-4842-8c61-0615a2874896_Sunday-Supra-15.03.26.Canva.pdf",
  "https://ugc.production.linktr.ee/3999b722-bab5-4d90-9e32-e1bd9db6479c_DD-Lunch-Pre-theater.SetLunch-A4Menu.pdf--1-.pdf",
  "https://ugc.production.linktr.ee/1c06fc3d-0593-41c9-989d-f049cb85d6d1_DD-Supra1-6Peoplec28.04.26-New.pdf"
];

function fetchBuffer(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      // Handle redirects
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return fetchBuffer(res.headers.location).then(resolve).catch(reject);
      }
      const chunks = [];
      res.on('data', (chunk) => chunks.push(chunk));
      res.on('end', () => resolve(Buffer.concat(chunks)));
      res.on('error', reject);
    }).on('error', reject);
  });
}

async function parsePdfs() {
  for (let i = 0; i < urls.length; i++) {
    const url = urls[i];
    console.log(`\n\n=== PDF ${i + 1} ===\n`);
    try {
      const buffer = await fetchBuffer(url);
      const data = await pdf(buffer);
      console.log(data.text);
    } catch (e) {
      console.error("Error parsing", url, e.message);
    }
  }
}

parsePdfs();
