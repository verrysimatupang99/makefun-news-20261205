import { DAY, REGIONS, STATS, TIMELINE, EXCLUDED, CARDS, BRIEFS } from './data.mjs';
import { writeFileSync, mkdirSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const tmp = '/tmp/news-render-20261205';
mkdirSync(tmp, { recursive: true });

const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const regionColor = name => (REGIONS.find(r => r.name === name)?.color || '#334155');
const vColor = v => ({ OFFICIAL:'#06834a', CONFIRMED:'#087ca7', REPORTED:'#5c6470', CLAIM:'#c21f35' }[v] || '#5c6470');
const vText = v => ({ OFFICIAL:'OFFICIAL', CONFIRMED:'CONFIRMED', REPORTED:'REPORTED', CLAIM:'CLAIM' }[v] || v);

function shape(icon) {
  const red = '#e33b2f', orange = '#f58220', yellow = '#ffd15c', navy = '#0b1838', blue = '#1675c8', pale = '#dce9ef', ink = '#101a34';
  const common = `<rect width="320" height="120" fill="#152449"/><rect y="82" width="320" height="38" fill="#0b1838"/>`;
  switch(icon) {
    case 'dam': return `${common}
      <path d="M0 82h320" stroke="#4ca3d7" stroke-width="3"/><path d="M0 92c35-8 60 8 95 0s62 8 100 0 65 7 125 0" fill="none" stroke="#7bc5ea" stroke-width="3"/>
      <path d="M92 25h95l14 60H76z" fill="#aeb8bd"/><path d="M103 34h72l7 43H94z" fill="#d7dee1"/><path d="M115 20h50v13h-50z" fill="#6d7b83"/>
      <path d="M32 22l55 25" stroke="${red}" stroke-width="4"/><path d="M85 47l-10-3 4 10z" fill="${red}"/><path d="M240 14l-49 29" stroke="${red}" stroke-width="4"/><path d="M191 43l10-4-3 11z" fill="${red}"/>
      <path d="M32 57l14 26H18z" fill="#f7c64a"/><text x="32" y="76" text-anchor="middle" font-family="DejaVu Sans" font-size="18" font-weight="bold" fill="#111">!</text>`;
    case 'tanker': return `<rect width="320" height="120" fill="#101c3e"/><rect y="78" width="320" height="42" fill="#062d52"/>
      <path d="M0 83c34-9 58 8 92 0s60 8 96 0 62 7 132 0" stroke="#4aa7d8" fill="none" stroke-width="3"/>
      ${[45,135,225].map(x=>`<path d="M${x} 66h70l-9 19H${x+8}z" fill="#242c36"/><rect x="${x+12}" y="55" width="26" height="12" fill="#67737f"/><path d="M${x+31} 55c-14-16 4-18-2-32 16 9 5 19 16 29 10 10-2 17-14 14z" fill="${orange}"/><path d="M${x+34} 53c-5-11 5-13 3-23 11 9 3 16 10 22 5 7-3 11-13 10z" fill="${yellow}"/><ellipse cx="${x+36}" cy="21" rx="13" ry="8" fill="#56606c" opacity=".9"/>`).join('')}
      <text x="160" y="112" text-anchor="middle" font-family="DejaVu Sans" font-size="10" font-weight="bold" fill="#9ed4f2">EASTERN STRAIT - STS TRANSFER</text>`;
    case 'mine': return `<rect width="320" height="120" fill="#d7c69b"/><path d="M0 76l70-48 54 35 68-51 64 48 64-27v87H0z" fill="#806d52"/><path d="M0 89h320v31H0z" fill="#514638"/>
      <path d="M126 82l25-50 25 50" fill="none" stroke="#1a2430" stroke-width="5"/><path d="M138 56h26M132 70h39" stroke="#1a2430" stroke-width="4"/><circle cx="151" cy="45" r="8" fill="#1a2430"/>
      <path d="M36 82h58v25H36z" fill="#b5372e"/><path d="M30 82l35-24 36 24z" fill="#e0dcd0"/><text x="65" y="101" text-anchor="middle" font-family="DejaVu Sans" font-size="12" font-weight="bold" fill="#fff">8</text>
      <path d="M219 74l14 28h-28z" fill="#f7c64a"/><text x="219" y="93" text-anchor="middle" font-family="DejaVu Sans" font-size="17" font-weight="bold" fill="#111">!</text><path d="M247 86c13-9 29-9 43 0" stroke="#f0f0f0" stroke-width="5" fill="none"/>`;
    case 'execution': return `<rect width="320" height="120" fill="#152449"/><rect y="88" width="320" height="32" fill="#0b1838"/>
      ${[0,1,2,3,4,5,6].map(i=>`<rect x="${18+i*41}" y="10" width="23" height="18" fill="${i%2?'#f2f0e7':'#c73338'}"/>`).join('')}<rect x="18" y="10" width="65" height="18" fill="#244b9b"/>
      <rect x="132" y="47" width="56" height="13" rx="3" fill="#69707d"/><rect x="145" y="58" width="9" height="38" fill="#69707d"/><rect x="168" y="58" width="9" height="38" fill="#69707d"/><rect x="126" y="91" width="72" height="8" rx="2" fill="#3f4651"/>
      <circle cx="160" cy="40" r="12" fill="#d7b08d"/><rect x="147" y="32" width="26" height="11" rx="3" fill="#202936"/>
      <text x="160" y="114" text-anchor="middle" font-family="DejaVu Sans" font-size="10" font-weight="bold" fill="#e8eef8">19:17 UTC - FORT HOOD</text>`;
    case 'lng': return `<rect width="320" height="120" fill="#c8d9e5"/><rect y="82" width="320" height="38" fill="#587d99"/>
      ${[72,133,194].map(x=>`<circle cx="${x}" cy="62" r="28" fill="#f4f7f4" stroke="#728691" stroke-width="4"/><path d="M${x-28} 62h56" stroke="#728691" stroke-width="3"/>`).join('')}
      <path d="M238 74h58l-8 17h-56z" fill="#26313c"/><rect x="252" y="61" width="24" height="13" fill="#6e7e8c"/><path d="M20 40l280 58" stroke="${red}" stroke-width="9"/><path d="M20 40l280 58" stroke="#fff" stroke-width="2" stroke-dasharray="8 8"/>
      <text x="160" y="113" text-anchor="middle" font-family="DejaVu Sans" font-size="10" font-weight="bold" fill="#fff">77 Mt/y -&gt; 142 Mt/y, delayed</text>`;
    case 'village': return `<rect width="320" height="120" fill="#252c3e"/><rect y="86" width="320" height="34" fill="#171c28"/>
      ${[34,102,178,248].map((x,i)=>`<g><rect x="${x}" y="58" width="48" height="35" fill="${i%2?'#6a4a38':'#75523d'}"/><path d="M${x-5} 59l29-22 29 22z" fill="#342b27"/><path d="M${x+22} 58c-10-18 7-20 0-35 15 9 5 20 15 29 9 9-2 17-13 17z" fill="${orange}"/><path d="M${x+25} 55c-4-10 6-11 3-20 9 8 3 14 9 20 4 6-3 10-12 9z" fill="${yellow}"/></g>`).join('')}
      <path d="M18 95c30 9 54 9 84 0M202 96c30 8 58 8 91 0" stroke="#e6e0d1" stroke-width="4" fill="none"/><text x="160" y="114" text-anchor="middle" font-family="DejaVu Sans" font-size="10" font-weight="bold" fill="#ffd9aa">1,000+ HOMES REPORTED BURNED</text>`;
    case 'ballot': return `<rect width="320" height="120" fill="#e7ecdf"/><rect y="90" width="320" height="30" fill="#b7c6a9"/>
      ${[0,1,2,3,4,5,6].map(i=>`<g><rect x="${25+i*39}" y="62" width="29" height="34" rx="3" fill="${['#d43a2e','#f2b035','#177e54','#2b65b7','#7a3d9e','#e27f22','#42505d'][i]}"/><ellipse cx="${39.5+i*39}" cy="62" rx="14.5" ry="6" fill="#26313c"/><text x="${39.5+i*39}" y="86" text-anchor="middle" font-family="DejaVu Sans" font-size="10" font-weight="bold" fill="#fff">${i+1}</text></g>`).join('')}
      <circle cx="162" cy="26" r="12" fill="#f7f1df" stroke="#26313c" stroke-width="3"/><path d="M162 38v23" stroke="#26313c" stroke-width="3" stroke-dasharray="4 4"/><text x="160" y="114" text-anchor="middle" font-family="DejaVu Sans" font-size="10" font-weight="bold" fill="#26313c">MARBLES - NOT PAPER BALLOTS</text>`;
    case 'tunnel': return `<rect width="320" height="120" fill="#909ba5"/><path d="M34 111V62C34 20 286 20 286 62v49" fill="#26313c"/><path d="M52 111V67c0-31 216-31 216 0v44" fill="#0b0e14"/>
      <rect x="98" y="69" width="78" height="27" rx="4" fill="#596672"/><rect x="169" y="74" width="27" height="22" rx="3" fill="#35404c"/><circle cx="119" cy="99" r="8" fill="#111"/><circle cx="177" cy="99" r="8" fill="#111"/>
      <path d="M116 68c-12-18 6-19 0-34 15 8 6 20 16 28 9 8-2 17-16 17z" fill="${orange}"/><path d="M121 64c-4-10 6-10 3-19 9 7 3 13 9 19 4 6-3 10-12 8z" fill="${yellow}"/>
      <text x="239" y="82" text-anchor="middle" font-family="DejaVu Sans" font-size="28" font-weight="bold" fill="#f2f0e7">26</text><text x="239" y="96" text-anchor="middle" font-family="DejaVu Sans" font-size="8" fill="#f2f0e7">DEAD</text>`;
    case 'watercannon': return `<rect width="320" height="120" fill="#0c4d78"/><rect y="78" width="320" height="42" fill="#063a62"/>
      <path d="M0 84c31-9 59 7 91 0s57 7 91 0 63 8 138 0" stroke="#79c9e8" fill="none" stroke-width="3"/>
      <path d="M38 62h84l-12 19H50z" fill="#e8ecef"/><rect x="62" y="48" width="32" height="14" fill="#667682"/><text x="80" y="77" text-anchor="middle" font-family="DejaVu Sans" font-size="8" font-weight="bold" fill="#26313c">BRP</text>
      <path d="M213 62h78l-10 19h-65z" fill="#2b333d"/><rect x="232" y="47" width="28" height="15" fill="#8996a1"/><text x="247" y="77" text-anchor="middle" font-family="DejaVu Sans" font-size="8" font-weight="bold" fill="#fff">CCG</text>
      <path d="M211 54C172 25 142 29 111 51" fill="none" stroke="#a6ecff" stroke-width="8"/><path d="M211 54C172 25 142 29 111 51" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="5 5"/>
      <path d="M18 18c48 17 101 17 148 0s94-13 137 4" fill="none" stroke="${red}" stroke-width="2" stroke-dasharray="7 5"/>`;
    case 'bitcoin': return `<rect width="320" height="120" fill="#f1e7d2"/><rect x="18" y="18" width="284" height="78" fill="#fff8e8" stroke="#c9b98f"/>
      <path d="M34 32l52 15 39-7 42 23 39-8 44 31" fill="none" stroke="${red}" stroke-width="5"/><path d="M250 86l-2-15 14 6z" fill="${red}"/>
      <circle cx="78" cy="66" r="29" fill="#f39c12" stroke="#9d5900" stroke-width="4"/><text x="78" y="77" text-anchor="middle" font-family="DejaVu Serif" font-size="39" font-weight="bold" fill="#fff">B</text><path d="M65 42l23 47" stroke="#8d4e00" stroke-width="4"/>
      <text x="191" y="79" font-family="DejaVu Sans" font-size="27" font-weight="bold" fill="${red}">-13.8%</text><text x="192" y="94" font-family="DejaVu Sans" font-size="9" fill="#57492c">13:05 UTC PRINT</text>`;
    case 'crypto': return `<rect width="320" height="120" fill="#17213a"/>
      ${[54,101,151,207,260].map((x,i)=>`<circle cx="${x}" cy="${26+(i%2)*19}" r="6" fill="#6fd3e7"/><path d="M${x} ${26+(i%2)*19}L160 69" stroke="#315d78" stroke-width="2"/>`).join('')}
      <path d="M160 36l48 18v29c0 25-27 35-48 43-21-8-48-18-48-43V54z" fill="#263f61" stroke="#8ce2f0" stroke-width="4"/><rect x="132" y="66" width="56" height="38" rx="6" fill="#f3c348"/><path d="M144 66v-9c0-18 32-18 32 0v9" fill="none" stroke="#f3c348" stroke-width="9"/><circle cx="160" cy="82" r="6" fill="#17213a"/><rect x="157" y="84" width="6" height="13" fill="#17213a"/>
      <text x="30" y="105" font-family="DejaVu Sans Mono" font-size="10" fill="#78e4f0">0101  P-256  0110</text><text x="214" y="105" font-family="DejaVu Sans" font-size="9" font-weight="bold" fill="#fff">H1 2027 MIGRATION</text>`;
    case 'satellite': return `<rect width="320" height="120" fill="#050817"/><path d="M-20 122C40 58 280 58 340 122z" fill="#174c7d"/><path d="M-20 122C40 71 280 71 340 122z" fill="#1f79b7"/>
      ${[30,80,190,280].map(x=>`<circle cx="${x}" cy="${12+(x%3)*9}" r="1.7" fill="#fff"/>`).join('')}
      <rect x="135" y="30" width="48" height="25" rx="3" fill="#b7c1cd"/><rect x="88" y="36" width="43" height="13" fill="#2c68aa"/><rect x="187" y="36" width="43" height="13" fill="#2c68aa"/><circle cx="159" cy="42" r="7" fill="#596572"/>
      <path d="M42 94C102 42 181 31 282 15" fill="none" stroke="${red}" stroke-width="3" stroke-dasharray="7 5"/><path d="M282 15l-14 1 9 11z" fill="${red}"/><path d="M34 96l22-8-4 15z" fill="#d6dde5"/>
      <text x="160" y="111" text-anchor="middle" font-family="DejaVu Sans" font-size="10" font-weight="bold" fill="#e9f7ff">SPACE-BASED INTERCEPTOR - SUCCESS UNCLEAR</text>`;
    case 'missile': return `<rect width="320" height="120" fill="#c7d0d8"/><rect y="89" width="320" height="31" fill="#4b545e"/>
      <path d="M42 88l26-45 8 4-20 41z" fill="#313c48"/><path d="M66 42l15-9-2 13z" fill="${red}"/><rect x="39" y="86" width="50" height="15" fill="#1f2933"/>
      <path d="M254 88l-26-45-8 4 20 41z" fill="#313c48"/><path d="M230 42l-15-9 2 13z" fill="${red}"/><rect x="213" y="86" width="50" height="15" fill="#1f2933"/>
      <path d="M82 30c62-25 105-24 157 0" fill="none" stroke="${red}" stroke-width="4" stroke-dasharray="9 6"/><path d="M151 43l15 15m0-15l-15 15" stroke="#ffd15c" stroke-width="7"/><circle cx="160" cy="50" r="8" fill="${orange}"/>
      <text x="160" y="115" text-anchor="middle" font-family="DejaVu Sans" font-size="10" font-weight="bold" fill="#fff">SANAA - DHAMAR - RIYADH</text>`;
    default: return common;
  }
}

function scene(story, small=false) {
  const vb = small ? '0 0 320 120' : '0 0 320 120';
  return `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${shape(story.icon)}</svg>`;
}

function verBadge(v) {
  return `<span class="ver" style="background:${vColor(v)}">${vText(v)}</span>`;
}

function leadCard(story) {
  const rc = regionColor(story.region);
  return `<article class="lead card" style="border-top-color:${rc}">
    <div class="art leadart">${scene(story)}<span class="num" style="background:${rc}">${story.id}</span>${verBadge(story.verification)}</div>
    <div class="cardbody">
      <div class="kicker" style="color:${rc}">${esc(story.city)} - ${esc(story.field)}</div>
      <h3>${esc(story.headline)}</h3>
      <p class="sum">${esc(story.summary)}</p>
      <p class="why"><b>WHY IT MATTERS</b> ${esc(story.why)}</p>
      <div class="source">${esc(story.source)}</div>
    </div>
  </article>`;
}

function smallCard(story) {
  const rc = regionColor(story.region);
  return `<article class="small card" style="border-top-color:${rc}">
    <div class="art smallart">${scene(story, true)}<span class="num smallnum" style="background:${rc}">${story.id}</span>${verBadge(story.verification)}</div>
    <div class="smallbody">
      <div class="kicker sk" style="color:${rc}">${esc(story.city)} - ${esc(story.field)}</div>
      <h4>${esc(story.headline)}</h4>
      <p class="ssum">${esc(story.summary)}</p>
      <p class="swhy"><b>WHY</b> ${esc(story.why)}</p>
      <div class="source ssource">${esc(story.source)}</div>
    </div>
  </article>`;
}

const SHORT = {
14:'Hezbollah opens protest campaign',15:'Aramco cuts Asia crude to $8 discount',16:'World Bank seeks $100bn poorest fund',17:'Mercedes saves plants in EUR7bn deal',18:'Ireland floats softer 90% car-CO2 target',19:'Belgium recalls coalition on EUR10bn savings',20:'Kremlin tells Europe to clarify talks role',21:'Greek tax site offline after cyberattack',22:'Two men die in Channel crossing',23:'Ebola outbreak reaches 12,515 cases, 6,166 deaths',24:'Machado convoy pelted before shrine Mass',25:'MS-13 threat alert for four city zones',26:'Cuba condemns leaflet flight over Havana',27:'Exxon inspects 200,000-bpd Venezuela project',28:'FAO: cadmium threatens $4.5bn cacao trade',29:'Japan weighs JPY3tn household support',30:'Honda taps Shikama, 49, as president',31:'Indian Oil backs $1.79bn green projects',32:'Narang leads IOA as 2036 bid advances',33:'India holds to 4.3% deficit target',34:'Heat dome keeps Australia on fire alert',35:'Niemann four clear at Australian Open',36:'Douglass sets three swim world records',37:'Ghana, South Africa sweep playoff round',38:'Tornado watch spans 71 US counties'
};

function briefRows(items) {
  return items.map(s => `<div class="brief"><span class="bnum" style="background:${regionColor(s.region)}">${s.id}</span><span class="bcity">${esc(s.city)}</span><span class="bhead">${esc(SHORT[s.id] || s.headline)}</span><span class="bsource">${esc(s.source.split(' - ')[0])}</span></div>`).join('');
}

function project(lon, lat, w=236, h=142) {
  return [((lon+180)/360)*w, ((90-lat)/180)*h];
}
const continents = [
  // North America, hand-authored coarse polygon
  [[-166,70],[-145,72],[-126,70],[-110,72],[-92,70],[-78,62],[-60,51],[-52,45],[-70,35],[-82,25],[-97,20],[-105,18],[-118,28],[-128,42],[-145,58]],
  // South America
  [[-78,9],[-62,11],[-50,3],[-42,-7],[-39,-18],[-49,-33],[-61,-51],[-70,-54],[-75,-39],[-71,-21],[-79,-5]],
  // Greenland
  [[-58,76],[-35,80],[-20,74],[-31,65],[-49,61]],
  // Africa
  [[-17,21],[-5,35],[10,37],[28,34],[42,15],[50,6],[42,-10],[34,-26],[20,-35],[8,-31],[12,-16],[6,4],[-9,7]],
  // Eurasia main
  [[-10,38],[-5,48],[6,56],[22,66],[48,68],[78,72],[110,73],[145,68],[172,62],[179,55],[158,50],[139,39],[126,24],[108,9],[96,5],[86,20],[72,18],[58,25],[46,29],[35,37],[22,38],[8,43]],
  // South-east Asian islands
  [[96,5],[111,1],[123,-5],[139,-8],[151,-10],[134,-12],[114,-10],[100,-6]],
  // Australia
  [[113,-12],[132,-11],[150,-20],[154,-31],[145,-42],[127,-35],[113,-27]],
  // New Zealand
  [[167,-35],[176,-39],[173,-47],[165,-46]],
  // Antarctica hint
  [[-180,-72],[-120,-70],[-60,-72],[0,-70],[60,-72],[120,-70],[180,-72],[180,-85],[-180,-85]]
];
function mapSvg() {
  const w=236,h=142;
  const poly=continents.map(c=>`<polygon points="${c.map(([lon,lat])=>project(lon,lat,w,h).map(n=>n.toFixed(1)).join(',')).join(' ')}" fill="#a8b3a7" stroke="#f4efe1" stroke-width="1"/>`).join('');
  const pins=CARDS.map(s=>{
    const [x,y]=project(s.lon,s.lat,w,h);
    return `<g><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8" fill="${regionColor(s.region)}" stroke="#fff" stroke-width="1.4"/><text x="${x.toFixed(1)}" y="${(y+2.8).toFixed(1)}" text-anchor="middle" font-family="DejaVu Sans" font-size="7" font-weight="bold" fill="#fff">${s.id}</text></g>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" class="worldmap"><rect width="${w}" height="${h}" fill="#d9e9ef"/>${poly}${pins}</svg>`;
}

const leftBriefs = BRIEFS.slice(0,13);
const rightBriefs = BRIEFS.slice(13);
const chipHtml = REGIONS.map(r=>`<div class="chip" style="background:${r.color}"><b>${r.name}</b><span>${r.count}</span></div>`).join('');
const statHtml = STATS.map(s=>`<div class="stat"><div class="statn">${esc(s.n)}</div><div class="statl">${esc(s.label)}</div></div>`).join('');
const timelineHtml = TIMELINE.map((x,i)=>`${i?'<i>+</i>':''}<span class="tl"><b>${esc(x.t)}</b>${esc(x.text)}</span>`).join('');
const legendHtml = REGIONS.map(r=>`<span><i style="background:${r.color}"></i>${r.name} (${r.count})</span>`).join('');

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box}html,body{margin:0;width:1024px;height:1024px;overflow:hidden;background:#f5efdc;color:#111a33;font-family:'DejaVu Sans Condensed','DejaVu Sans',sans-serif}
.page{position:relative;width:1024px;height:1024px;overflow:hidden;background:#f5efdc}
.topbar{position:absolute;left:0;top:0;width:1024px;height:18px;background:#111a49;color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 10px;font-size:9px;font-weight:700;letter-spacing:.7px}
.masthead{position:absolute;left:0;top:17px;width:1024px;text-align:center;font-family:'DejaVu Serif Condensed','DejaVu Serif',serif;font-weight:bold;font-size:52px;line-height:64px;color:#111a49;letter-spacing:-1.6px}
.kick{position:absolute;left:0;top:79px;width:1024px;text-align:center;font-family:'DejaVu Serif Condensed','DejaVu Serif',serif;font-style:italic;font-size:18px;color:#cf1f2d;font-weight:700}
.stats{position:absolute;left:8px;top:102px;width:1008px;height:49px;border-top:2px solid #111a49;border-bottom:2px solid #111a49;display:grid;grid-template-columns:repeat(6,1fr)}
.stat{display:flex;align-items:center;gap:6px;padding:3px 6px;border-right:1px solid #9b9a91}.stat:last-child{border-right:0}.statn{font-family:'DejaVu Serif Condensed',serif;font-weight:bold;font-size:27px;color:#d7192d;letter-spacing:-.8px;white-space:nowrap}.statl{font-size:8.2px;line-height:1.08;color:#18203c;font-weight:600}
.chips{position:absolute;left:8px;top:154px;width:1008px;height:18px;display:grid;grid-template-columns:repeat(9,1fr);gap:4px}.chip{color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 5px;font-size:8.1px;font-weight:700;letter-spacing:.1px;white-space:nowrap}.chip span{font-size:11px}
.timeline{position:absolute;left:8px;top:175px;width:1008px;height:24px;background:#111a49;color:#fff;display:flex;align-items:center;padding:0 8px;gap:5px;font-size:7.5px;overflow:hidden}.timeline:before{content:'SATURDAY UTC';font-weight:bold;color:#ffb3aa;margin-right:3px;font-size:8.3px}.tl b{color:#ffd15c;margin-right:4px}.tl{white-space:nowrap}.timeline i{color:#9e2c2c;font-style:normal;font-weight:bold;font-size:10px}
.leads{position:absolute;left:8px;top:203px;width:1008px;height:207px;display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.smalls{position:absolute;left:8px;top:414px;width:1008px;height:290px;display:grid;grid-template-columns:repeat(5,1fr);grid-template-rows:repeat(2,142px);gap:6px}
.card{background:#fffdf4;border:1px solid #1c2340;border-top-width:4px;position:relative;overflow:hidden}.art{position:relative;overflow:hidden}.art svg{display:block;width:100%;height:100%}.leadart{height:76px}.smallart{height:38px}.num{position:absolute;left:5px;top:5px;width:20px;height:20px;border-radius:50%;color:#fff;text-align:center;line-height:20px;font-weight:bold;font-size:10px;border:2px solid #fff}.smallnum{width:17px;height:17px;line-height:17px;font-size:8.5px;border-width:1.5px}.ver{position:absolute;right:4px;top:4px;color:#fff;font-size:7.4px;font-weight:bold;letter-spacing:.4px;padding:3px 5px;border-radius:2px;box-shadow:0 0 0 1px rgba(255,255,255,.65)}
.cardbody{padding:5px 7px 5px}.kicker{font-size:8.3px;font-weight:800;letter-spacing:.45px;margin-bottom:2px;white-space:nowrap;overflow:hidden}.lead h3{font-family:'DejaVu Serif Condensed',serif;font-size:18.2px;line-height:1.02;margin:0 0 4px;color:#101a33;letter-spacing:-.3px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.sum{font-size:9.7px;line-height:1.17;margin:0 0 4px;color:#17203c;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}.why{font-size:8.8px;line-height:1.13;margin:0;color:#c91628;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.why b{background:#c91628;color:#fff;padding:1px 3px;margin-right:3px;font-size:7.7px}.source{position:absolute;left:7px;right:7px;bottom:4px;font-size:7.5px;color:#596070;white-space:nowrap;overflow:hidden}.lead .why{padding-bottom:12px}
.smallbody{padding:4px 5px}.sk{font-size:6.9px;margin-bottom:1px}.small h4{font-family:'DejaVu Serif Condensed',serif;font-size:12.5px;line-height:1.02;margin:0 0 2px;color:#101a33;letter-spacing:-.1px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.ssum{font-size:7.55px;line-height:1.12;margin:0 0 2px;color:#17203c;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}.swhy{font-size:6.9px;line-height:1.08;margin:0;color:#c91628;font-weight:700;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.swhy b{background:#c91628;color:#fff;padding:0 2px;margin-right:2px;font-size:6.2px}.ssource{font-size:6.3px;bottom:3px;left:5px;right:5px}.small .swhy{padding-bottom:9px}
.bottom{position:absolute;left:8px;top:708px;width:1008px;height:264px}.mapbox{position:absolute;left:0;top:0;width:270px;height:264px;background:#fffdf4;border:1px solid #1c2340;padding:5px}.sectitle{font-family:'DejaVu Serif Condensed',serif;font-size:14px;font-weight:bold;color:#111a49;border-bottom:1px solid #111a49;margin-bottom:4px}.sectitle small{font-family:'DejaVu Sans Condensed';font-size:7.5px;color:#596070;font-weight:normal}.worldmap{display:block;width:258px;height:146px;border:1px solid #879aa1}.mapnote{font-size:6.8px;line-height:1.1;color:#3f485a;margin:3px 0}.reglegend{display:grid;grid-template-columns:1fr 1fr;gap:1px 6px;font-size:6.9px;line-height:1.1}.reglegend i{display:inline-block;width:8px;height:8px;margin-right:3px}.reglegend span{white-space:nowrap}
.briefbox{position:absolute;left:278px;top:0;width:730px;height:264px;background:#fffdf4;border:1px solid #1c2340;padding:5px 6px}.briefcols{display:grid;grid-template-columns:1fr 1fr;column-gap:12px}.brief{height:18px;display:flex;align-items:center;border-bottom:1px dotted #a7a7a0;font-size:7.7px;overflow:hidden;white-space:nowrap}.bnum{display:inline-block;width:16px;height:14px;line-height:14px;text-align:center;color:#fff;font-size:7px;font-weight:bold;margin-right:4px;flex:0 0 16px}.bcity{font-weight:800;color:#111a49;margin-right:4px}.bhead{font-weight:600;overflow:hidden;text-overflow:ellipsis}.bsource{margin-left:auto;color:#596070;font-size:7px;padding-left:5px}.briefhead{font-family:'DejaVu Serif Condensed',serif;font-size:14px;font-weight:bold;color:#111a49;border-bottom:1px solid #111a49;margin-bottom:3px}.briefhead em{float:right;font-family:'DejaVu Serif Condensed';font-size:9px;color:#c91628}
.datecheck{position:absolute;left:8px;top:976px;width:1008px;height:21px;border:2px solid #c91628;background:#fffdf4;display:flex;align-items:center;padding:0 7px;gap:6px;font-size:8.5px}.datecheck b{background:#c91628;color:white;padding:2px 5px;font-size:8px}.datecheck span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.footer{position:absolute;left:8px;top:1000px;width:1008px;height:20px;color:#111a49;display:flex;align-items:center;justify-content:space-between;font-size:8px;font-weight:600}.howsure b{padding:1px 3px;color:#fff;margin-right:2px}.howsure .o{background:#06834a}.howsure .c{background:#087ca7}.howsure .r{background:#5c6470}.howsure .x{background:#c21f35}.compiled{font-family:'DejaVu Serif Condensed',serif;font-style:italic;color:#c91628}
</style></head><body><main class="page">
<header class="topbar"><span>THE WORLD IN ONE DAY</span><span>${esc(DAY.badge)}</span></header>
<div class="masthead">${esc(DAY.date)}</div>
<div class="kick">${esc(DAY.kicker)}</div>
<section class="stats">${statHtml}</section>
<section class="chips">${chipHtml}</section>
<section class="timeline">${timelineHtml}</section>
<section class="leads">${CARDS.slice(0,3).map(leadCard).join('')}</section>
<section class="smalls">${CARDS.slice(3).map(smallCard).join('')}</section>
<section class="bottom">
  <div class="mapbox"><div class="sectitle">WHERE IT HAPPENED <small>pins = stories 1-13</small></div>${mapSvg()}<div class="mapnote">Hand-drawn locator shapes; pin positions are approximate city or theater coordinates.</div><div class="reglegend">${legendHtml}</div></div>
  <div class="briefbox"><div class="briefhead">ALSO ON SATURDAY 5 DECEMBER - STORIES 14-38 <em>every line dated 5 Dec 2026</em></div><div class="briefcols"><div>${briefRows(leftBriefs)}</div><div>${briefRows(rightBriefs)}</div></div></div>
</section>
<section class="datecheck"><b>DATE CHECK - EXCLUDED</b><span>${EXCLUDED.map(esc).join('  -  ')}</span></section>
<footer class="footer"><span class="howsure"><b class="c">CONFIRMED</b>2+ outlets  <b class="o">OFFICIAL</b>on record  <b class="r">REPORTED</b>single wire  <b class="x">CLAIM</b>one side's account</span><span class="compiled">Compiled after the day ended in UTC - pictures drawn in code, not photos - no speculation shown as fact</span></footer>
</main></body></html>`;

const htmlPath = join(tmp, 'index.html');
const shotPath = join(tmp, 'shot.png');
const outPath = join(root, 'entry.png');
writeFileSync(htmlPath, html);

const chromium = process.env.CHROMIUM || '/root/.cache/ms-playwright/chromium-1200/chrome-linux64/chrome';
execFileSync(chromium, [
  '--headless', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--disable-dev-shm-usage',
  '--force-device-scale-factor=1', '--window-size=1024,1146', `--screenshot=${shotPath}`, `file://${htmlPath}`
], { stdio: 'pipe' });

execFileSync('python3', ['-c', `
from PIL import Image
im = Image.open(${JSON.stringify(shotPath)})
assert im.size[0] == 1024, im.size
crop = im.crop((0, 0, 1024, 1024)).convert('RGB')
crop.save(${JSON.stringify(outPath)}, 'JPEG', quality=82, optimize=True, progressive=False)
print(crop.size)
`], { stdio: 'inherit' });
console.log(`wrote ${outPath} bytes=${statSync(outPath).size}`);
