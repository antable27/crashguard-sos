const fs = require('fs');
const path = require('path');

const manifestPath = path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'AndroidManifest.xml');
if (!fs.existsSync(manifestPath)) {
  console.error('AndroidManifest.xml not found at:', manifestPath);
  process.exit(1);
}

let xml = fs.readFileSync(manifestPath, 'utf8');
const permissions = [
  'android.permission.ACCESS_FINE_LOCATION',
  'android.permission.ACCESS_COARSE_LOCATION',
  'android.permission.VIBRATE',
  'android.permission.WAKE_LOCK',
  'android.permission.POST_NOTIFICATIONS'
];

const toInsert = permissions
  .filter((perm) => !xml.includes(perm))
  .map((perm) => `    <uses-permission android:name="${perm}" />`)
  .join('\n');

if (toInsert) {
  xml = xml.replace('<application', `${toInsert}\n\n    <application`);
  fs.writeFileSync(manifestPath, xml, 'utf8');
  console.log('Added Android permissions to AndroidManifest.xml');
} else {
  console.log('All required Android permissions already present.');
}
