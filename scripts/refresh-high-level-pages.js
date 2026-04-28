const fs = require('fs');
const path = require('path');

const targetDir = process.argv[2]
  ? path.resolve(process.argv[2])
  : path.resolve('reports', 'ladder-20260428-122002');

if (!fs.existsSync(targetDir)) {
  console.error(`Folder not found: ${targetDir}`);
  process.exit(1);
}

const jsonFiles = fs
  .readdirSync(targetDir)
  .filter((f) => /^vu-\d+\.json$/.test(f))
  .sort((a, b) => Number(a.match(/\d+/)[0]) - Number(b.match(/\d+/)[0]));

if (!jsonFiles.length) {
  console.error(`No vu-*.json files found in: ${targetDir}`);
  process.exit(1);
}

for (const file of jsonFiles) {
  const vu = Number(file.match(/\d+/)[0]);
  const jsonPath = path.join(targetDir, file);
  const metrics = extractMetrics(jsonPath, vu);
  const html = buildPrettyHtml(metrics);
  fs.writeFileSync(path.join(targetDir, `vu-${vu}-beautified.html`), html, 'utf8');
}

console.log(`Regenerated ${jsonFiles.length} High-Level Analysis pages in ${targetDir}`);

function extractMetrics(jsonPath, vu) {
  const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  const counters = (((data || {}).aggregate || {}).counters) || {};
  const summaries = (((data || {}).aggregate || {}).summaries) || {};
  const rates = (((data || {}).aggregate || {}).rates) || {};

  const code200 = num(counters['http.codes.200']);
  const code4xx = sumMatching(counters, /^http\.codes\.4\d\d$/);
  const code5xx = sumMatching(counters, /^http\.codes\.5\d\d$/);
  const requests = num(counters['http.requests']);
  const responses = num(counters['http.responses']);
  const vuCreated = num(counters['vusers.created']);
  const vuCompleted = num(counters['vusers.completed']);
  const vuFailed = num(counters['vusers.failed']);

  const rt = summaries['http.response_time'] || {};

  return {
    vu,
    status: vuFailed === 0 ? 'PASS' : 'FAIL',
    requests,
    responses,
    code200,
    code4xx,
    code5xx,
    vuCreated,
    vuCompleted,
    vuFailed,
    requestRate: num(rates['http.request_rate']),
    rtMin: num(rt.min),
    rtMax: num(rt.max),
    rtMean: num(rt.mean),
    rtP95: num(rt.p95),
    rtP99: num(rt.p99),
  };
}

function sumMatching(obj, regex) {
  return Object.keys(obj)
    .filter((k) => regex.test(k))
    .reduce((acc, k) => acc + num(obj[k]), 0);
}

function num(v) {
  if (typeof v !== 'number' || Number.isNaN(v)) return 0;
  return Math.round(v * 100) / 100;
}

function buildPrettyHtml(m) {
  const ok = m.status === 'PASS';
  const successPct = m.requests ? Math.round((m.code200 / m.requests) * 100) : 0;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>mPower Report - ${m.vu} VUs</title>
<style>
:root{--bg:#f4f7fc;--panel:#fff;--ink:#102038;--muted:#5a6b82;--line:#d8e2f0;--blue:#0a66c2;--green:#1f9d66;--red:#d94854}
*{box-sizing:border-box} body{margin:0;font-family:Segoe UI,Tahoma,Verdana,sans-serif;background:radial-gradient(circle at 0% 0%,#e7edf9 0%,transparent 38%),radial-gradient(circle at 100% 0%,#edf4ff 0%,transparent 40%),var(--bg);color:var(--ink)}
.wrap{max-width:1100px;margin:26px auto;padding:0 14px 22px}
.hero{background:linear-gradient(120deg,#102a43,#1e3a5f 55%,#2d4f7c);color:#fff;padding:20px;border-radius:14px;margin-bottom:12px;box-shadow:0 12px 28px rgba(12,26,48,.25)}
.hero-grid{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;column-gap:14px;row-gap:8px}
.hero-title-wrap{text-align:center}
.hero h1{margin:0 0 6px;font-size:1.45rem}.hero p{margin:0;opacity:.95}
.hero-logo-left,.hero-logo-right{display:flex;align-items:center}
.hero-logo-left{justify-content:flex-start}.hero-logo-right{justify-content:flex-end}
.hero-logo-left img,.hero-logo-right img{max-height:64px;max-width:260px;width:auto;height:auto;object-fit:contain;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.25);border-radius:10px;padding:4px 8px;backdrop-filter:blur(2px)}
.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:12px}
.card{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:12px}
.label{font-size:.8rem;color:var(--muted);text-transform:uppercase}.value{font-size:1.5rem;font-weight:700;margin-top:4px}
.ok{color:var(--green)}.bad{color:var(--red)}
.charts{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px}
.chart{height:240px}.chart canvas{width:100%!important;height:100%!important;border:1px solid #e9eef8;background:#fbfdff;border-radius:10px}
table{width:100%;border-collapse:collapse;font-size:.92rem}th,td{border:1px solid var(--line);padding:9px;text-align:left}th{background:#f6faff}
.report-footer{margin-top:16px;padding:12px 6px 4px;display:flex;justify-content:space-between;align-items:center;border-top:1px solid #c8d8f0;color:#28456f;font-size:.9rem;font-weight:600}
@media (max-width:900px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.charts{grid-template-columns:1fr}.hero-grid{grid-template-columns:1fr}.hero-logo-left,.hero-logo-right{justify-content:center}} @media (max-width:560px){.grid{grid-template-columns:1fr}.report-footer{flex-direction:column;gap:6px;text-align:center}}
</style>
</head>
<body>
<div class="wrap">
  <section class="hero">
    <div class="hero-grid">
      <div class="hero-logo-left">
        <img src="../assets/epdcl-logo.png" alt="EPDCL" onerror="this.style.display='none'" />
      </div>
      <div class="hero-title-wrap">
        <h1>mPower Performance Scaling Report - ${m.vu} VUs</h1>
        <p>High-Level Analysis with key metrics and graphs.</p>
      </div>
      <div class="hero-logo-right">
        <img src="../assets/cis-logo.png" alt="CIS" onerror="this.style.display='none'" />
      </div>
    </div>
  </section>
  <section class="grid">
    <article class="card"><div class="label">Overall</div><div class="value ${ok ? 'ok' : 'bad'}">${m.status}</div></article>
    <article class="card"><div class="label">Success Rate</div><div class="value">${successPct}%</div></article>
    <article class="card"><div class="label">Mean Latency</div><div class="value">${m.rtMean} ms</div></article>
    <article class="card"><div class="label">Failed VUsers</div><div class="value">${m.vuFailed}</div></article>
  </section>
  <section class="charts">
    <article class="card"><div class="chart"><canvas id="status"></canvas></div></article>
    <article class="card"><div class="chart"><canvas id="latency"></canvas></div></article>
  </section>
  <section class="card">
    <table>
      <thead><tr><th>Metric</th><th>Value</th><th>Notes</th></tr></thead>
      <tbody>
        <tr><td>VUsers Created</td><td>${m.vuCreated}</td><td>Configured iteration load</td></tr>
        <tr><td>VUsers Completed</td><td>${m.vuCompleted}</td><td>Successful scenario completions</td></tr>
        <tr><td>VUsers Failed</td><td>${m.vuFailed}</td><td>Functional failures</td></tr>
        <tr><td>HTTP 200</td><td>${m.code200}</td><td>Successful responses</td></tr>
        <tr><td>HTTP 4xx</td><td>${m.code4xx}</td><td>Client/auth errors</td></tr>
        <tr><td>HTTP 5xx</td><td>${m.code5xx}</td><td>Server errors</td></tr>
        <tr><td>Requests / Responses</td><td>${m.requests} / ${m.responses}</td><td>Traffic summary</td></tr>
        <tr><td>Latency min / max</td><td>${m.rtMin} / ${m.rtMax} ms</td><td>Response time range</td></tr>
        <tr><td>Latency p95 / p99</td><td>${m.rtP95} / ${m.rtP99} ms</td><td>Tail latency</td></tr>
      </tbody>
    </table>
  </section>
  <section class="report-footer">
    <div>Copyright © 2026 Fluentgrid Limited</div>
    <div>Powered by Fluentgrid</div>
  </section>
</div>
<script>
function donut(id, ok, fail){const c=document.getElementById(id),d=window.devicePixelRatio||1,w=c.clientWidth,h=c.clientHeight;c.width=w*d;c.height=h*d;const x=c.getContext('2d');x.scale(d,d);x.clearRect(0,0,w,h);const cx=w/2,cy=h/2,r=Math.min(w,h)*0.28,t=ok+fail,a=t?Math.PI*2*ok/t:0;x.beginPath();x.arc(cx,cy,r,0,Math.PI*2);x.strokeStyle='#f5d8dc';x.lineWidth=26;x.stroke();x.beginPath();x.arc(cx,cy,r,-Math.PI/2,-Math.PI/2+a);x.strokeStyle='#1f9d66';x.lineWidth=26;x.stroke();x.fillStyle='#102038';x.textAlign='center';x.font='700 22px Segoe UI';x.fillText(ok+'/'+t,cx,cy+8);x.font='12px Segoe UI';x.fillStyle='#5a6b82';x.fillText('HTTP 200',cx,cy+28)}
function bars(id,labels,vals,max,col){const c=document.getElementById(id),d=window.devicePixelRatio||1,w=c.clientWidth,h=c.clientHeight;c.width=w*d;c.height=h*d;const x=c.getContext('2d');x.scale(d,d);const p={t:16,r:10,b:34,l:38},cw=w-p.l-p.r,ch=h-p.t-p.b;x.clearRect(0,0,w,h);x.strokeStyle='#d8e2f0';for(let i=0;i<=5;i++){const y=p.t+ch*i/5;x.beginPath();x.moveTo(p.l,y);x.lineTo(w-p.r,y);x.stroke()}const n=vals.length,space=cw/n,bw=Math.min(40,space*.58);x.font='12px Segoe UI';for(let i=0;i<n;i++){const v=vals[i],bx=p.l+i*space+(space-bw)/2,bh=max?ch*v/max:0,by=p.t+ch-bh;x.fillStyle=col;x.fillRect(bx,by,bw,bh);x.fillStyle='#102038';x.textAlign='center';x.fillText(String(v),bx+bw/2,by-5);x.fillStyle='#5a6b82';x.fillText(labels[i],bx+bw/2,h-12)}}
donut('status', ${m.code200}, ${m.code4xx + m.code5xx});
bars('latency', ['Min','Mean','P95','P99','Max'], [${m.rtMin},${m.rtMean},${m.rtP95},${m.rtP99},${m.rtMax}], ${Math.max(m.rtMax, 1)}, '#0a66c2');
window.addEventListener('resize',()=>{donut('status', ${m.code200}, ${m.code4xx + m.code5xx});bars('latency', ['Min','Mean','P95','P99','Max'], [${m.rtMin},${m.rtMean},${m.rtP95},${m.rtP99},${m.rtMax}], ${Math.max(m.rtMax, 1)}, '#0a66c2');});
</script>
</body>
</html>`;
}
