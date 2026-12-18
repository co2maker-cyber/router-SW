// round trip: ptEncode → ptDecode inside the page, plus the Twofish official vectors
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
// expose ptEncode/ptDecode by evaluating the IIFE source with a hook
await p.goto('file:///home/user/router-sw/portbook.html');await p.waitForTimeout(400);
const html=require('fs').readFileSync('/home/user/router-sw/portbook.html','utf8');
const grab=(re)=>html.match(re)[0];
const src=[grab(/  const PT_TF = \(\(\) => \{[\s\S]*?\n  \}\)\(\);\n/),grab(/  async function zlibInflate[\s\S]*?\n  \}\n/),grab(/  async function qUncompress[\s\S]*?\n  \}\n/),grab(/  function ptModernPayload[\s\S]*?\n  \}\n/),grab(/  async function ptDecode[\s\S]*?\n  \}\n/),grab(/  async function ptEncode[\s\S]*?\n  \}\n/)].join('\n');
const r=await p.evaluate(async src=>{const f=new Function(src+';return {ptEncode,ptDecode,PT_TF};');const {ptEncode,ptDecode,PT_TF}=f();
 const hex=s=>Uint8Array.from(s.match(/../g).map(h=>parseInt(h,16))),toHex=b=>[...b].map(x=>x.toString(16).padStart(2,'0')).join('').toUpperCase();
 const vec=(k,pt,c)=>{const ks=PT_TF.key(hex(k)),o=new Uint8Array(16);PT_TF.enc(ks,hex(pt),0,o,0);return toHex(o)===c;};
 const out={v0:vec('00000000000000000000000000000000','00000000000000000000000000000000','9F589F5CF6122C32B6BFEC2F2AE8C35A')};
 for(const xml of ['<PACKETTRACER5><VERSION>9.0.0.0810</VERSION><NETWORK><DEVICES><DEVICE><ENGINE><TYPE model="2911">Router</TYPE><NAME>R1</NAME></ENGINE></DEVICE></DEVICES></NETWORK></PACKETTRACER5>','<A>'+'한글 x'.repeat(5000)+'</A>','<B>'+Array.from({length:3000},(_,i)=>String.fromCharCode(33+(i*7919)%90)).join('')+'</B>']){const enc=await ptEncode(xml);const dec=await ptDecode(enc);out[xml.slice(0,12)+'…'+xml.length]=dec===xml?'OK '+enc.length+'B':'MISMATCH';}
 return out;},src);
console.log(r,errs);await b.close();})();
