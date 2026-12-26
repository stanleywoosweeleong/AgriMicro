/* One definition of "has the shell changed?", shared by the manifest tool and the release test,
   so a content change can never ship without a version bump. */
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.join(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const sha=b=>crypto.createHash('sha256').update(b).digest('hex').slice(0,16);
const UNHASHED=['hero.webp','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png'];
/* The version string and the generated ?v= hashes are masked out, so bumping the version
   does not itself change the fingerprint. */
const mask=(s,version)=>s.split(version).join('{{VERSION}}').replace(/\?v=[0-9a-f]{16}/g,'?v={{HASH}}');
function shellFingerprint(html,version,imageVersions){
 const scripts=[...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m=>m[1]);
 const css=[...html.matchAll(/href="([^"]+\.css\?v=[^"]+)"/g)].map(m=>m[1]);
 const text=['index.html',...[...scripts,...css].map(f=>f.split('?')[0])];
 const h=crypto.createHash('sha256')
  .update(text.map(f=>f+':'+crypto.createHash('sha256').update(mask(read(f),version)).digest('hex')).join('\n'))
  .update(JSON.stringify(imageVersions))
  .update(UNHASHED.map(f=>f+':'+sha(fs.readFileSync(path.join(root,f)))).join('\n'));
 return h.digest('hex').slice(0,16);
}
module.exports={shellFingerprint,UNHASHED};
