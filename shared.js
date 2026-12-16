
function escapeHtml(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#039;'); }
const storage = {
  get(k,d){ try{ const r=localStorage.getItem(k); return r?JSON.parse(r):d; }catch{ return d; } },
  set(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); return true; }catch{ return false; } }
};
const state = {
  timers: [],
  telemetry: { battery:{level:null,charging:null,supported:false}, network:{type:null,downlink:null,supported:false}, gpu:{renderer:null,vendor:null}, cpu:{cores:1}, memory:{gb:null}, screen:{width:0,height:0,dpr:1}, touch:{maxPoints:0}, time:{timezone:'UTC',offset:0}, platform:{os:'',ua:''} },
  theme:{accent:'#39ff14',brightness:100}, settings:{wifi:false,vpn:false}
};
function toast(msg,err){ /* no-op in standalone */ }
async function readTelemetry(){
  const t=state.telemetry;
  try{ if(navigator.getBattery){ const b=await navigator.getBattery(); t.battery={level:Math.round(b.level*100),charging:b.charging,supported:true}; } }catch{ t.battery={level:null,charging:null,supported:false}; }
  try{ const c=navigator.connection||navigator.mozConnection||navigator.webkitConnection; if(c){ t.network={type:c.effectiveType||null,downlink:c.downlink||null,supported:true}; }else{ t.network={type:null,downlink:null,supported:false}; } }catch{ t.network={type:null,downlink:null,supported:false}; }
  try{ const cv=document.createElement('canvas'); const gl=cv.getContext('webgl')||cv.getContext('experimental-webgl'); if(gl){ const ext=gl.getExtension('WEBGL_debug_renderer_info'); if(ext){ t.gpu.renderer=gl.getParameter(ext.UNMASKED_RENDERER_WEBGL); t.gpu.vendor=gl.getParameter(ext.UNMASKED_VENDOR_WEBGL); }else{ t.gpu.renderer='Generic GPU'; t.gpu.vendor='Hidden'; } }else{ t.gpu.renderer='Generic GPU'; t.gpu.vendor='N/A'; } }catch{ t.gpu.renderer='Generic GPU'; t.gpu.vendor='N/A'; }
  try{ t.cpu.cores=navigator.hardwareConcurrency||1; }catch{ t.cpu.cores=1; }
  try{ t.memory.gb=navigator.deviceMemory||null; }catch{ t.memory.gb=null; }
  try{ t.screen={width:screen.width,height:screen.height,dpr:window.devicePixelRatio||1}; }catch{ t.screen={width:window.innerWidth,height:window.innerHeight,dpr:1}; }
  try{ t.touch.maxPoints=navigator.maxTouchPoints||0; }catch{ t.touch.maxPoints=0; }
  try{ const tz=Intl.DateTimeFormat().resolvedOptions(); t.time={timezone:tz.timeZone||'UTC',offset:new Date().getTimezoneOffset()}; }catch{ t.time={timezone:'UTC',offset:0}; }
  try{ t.platform={os:navigator.platform||'',ua:navigator.userAgent||''}; }catch{ t.platform={os:'',ua:''}; }
  state.telemetry=t;
}

function renderGenericApp(container, def){
  const colors = {System:'#39ff14',Network:'#00e5ff',Security:'#ff1744',Utility:'#ffb300',Media:'#00e5ff',Dev:'#39ff14',Fun:'#ffb300'};
  const c = colors[def.cat]||'var(--accent)';
  container.innerHTML = '<div class="card"><h4>'+escapeHtml(def.title)+' <span style="color:var(--text-muted);font-size:10px">['+escapeHtml(def.cat)+']</span></h4><p style="font-size:12px;color:var(--text-secondary);margin-bottom:10px">'+escapeHtml(def.desc||'')+'</p><div id="genOut_'+def.id+'"></div><div class="row" style="margin-top:10px"><button class="btn" id="genRun_'+def.id+'">Run</button><button class="btn" id="genClear_'+def.id+'">Clear</button></div></div>';
  const out = container.querySelector('#genOut_'+def.id);
  const run = () => {
    out.innerHTML = '';
    const lines = [];
    if(def.cat==='System'){ lines.push('CPU cores: '+state.telemetry.cpu.cores); lines.push('RAM: '+(state.telemetry.memory.gb!=null?state.telemetry.memory.gb+' GB':'N/A')); lines.push('Battery: '+(state.telemetry.battery.supported?(state.telemetry.battery.level!=null?state.telemetry.battery.level+'%':'N/A'):'AC/N/A')); lines.push('Screen: '+state.telemetry.screen.width+'x'+state.telemetry.screen.height); }
    else if(def.cat==='Network'){ lines.push('Host: 192.168.1.42'); lines.push('Gateway: 192.168.1.1'); lines.push('DNS: 8.8.8.8, 1.1.1.1'); lines.push('Latency: '+(20+Math.floor(Math.random()*60))+' ms'); }
    else if(def.cat==='Security'){ lines.push('Status: SECURE'); lines.push('Threats: 0'); lines.push('Last scan: '+new Date().toLocaleString()); lines.push('Firewall: ACTIVE'); }
    else if(def.cat==='Utility'){ lines.push('Result: '+(Math.random()*100).toFixed(2)); lines.push('Timestamp: '+new Date().toLocaleTimeString()); }
    else if(def.cat==='Media'){ lines.push('Media source: simulated'); lines.push('Resolution: 1920x1080'); lines.push('Codec: H.264 / AAC'); }
    else if(def.cat==='Dev'){ lines.push('Build: OK'); lines.push('Tests: 42 passed, 0 failed'); lines.push('Version: 3.1.0'); }
    else { lines.push('Data: simulated payload'); lines.push('Updated: '+new Date().toLocaleTimeString()); }
    lines.forEach(l=>{ const d=document.createElement('div'); d.className='scan-line'; d.textContent=l; out.appendChild(d); });
  };
  container.querySelector('#genRun_'+def.id).addEventListener('click', run);
  container.querySelector('#genClear_'+def.id).addEventListener('click', ()=>{ out.innerHTML=''; });
  run();
}
function buildAboutDev(container, def){
  const user = 'Rg100152';
  container.innerHTML = `
    <div class="card" style="text-align:center">
      <h2 style="color:var(--accent);margin:0">R.OS v3.1</h2>
      <div style="color:var(--text-muted);font-size:12px;margin-bottom:12px">Verde Mantis</div>
    </div>
    <div class="card" id="devProfileCard"><div style="color:var(--text-muted);font-size:12px">Loading GitHub profile...</div></div>
    <div class="card">
      <h4>Credits</h4>
      <p style="font-size:12px;color:var(--text-secondary);line-height:1.6">
        Built with vanilla HTML, CSS, and JavaScript. No frameworks, no CDN, no external fonts.
        Icons are hand-crafted SVG. Wallpapers are bundled locally.
      </p>
    </div>`;
  const card = container.querySelector('#devProfileCard');
  fetch('https://api.github.com/users/'+user)
    .then(r=>{ if(!r.ok) throw new Error('not found'); return r.json(); })
    .then(d=>{
      return fetch('https://api.github.com/users/'+user+'/repos?per_page=6&sort=updated')
        .then(r=> r.ok?r.json():[]).then(repos=>{
          card.innerHTML = `
            <div style="display:flex;gap:12px;align-items:center;margin-bottom:10px">
              <img src="${escapeHtml(d.avatar_url)}" style="width:72px;height:72px;border-radius:50%;border:2px solid var(--accent)" />
              <div>
                <div style="font-size:18px;font-weight:700">${escapeHtml(d.name||d.login)}</div>
                <div style="font-size:11px;color:var(--text-muted)">@${escapeHtml(d.login)}</div>
                <div style="font-size:12px;color:var(--text-secondary);margin-top:4px">${escapeHtml(d.bio||'')}</div>
                <div style="font-size:11px;color:var(--text-muted);margin-top:4px">${escapeHtml(d.location||'')}</div>
              </div>
            </div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:10px">
              <div class="card" style="text-align:center;padding:6px"><div style="font-size:18px;color:var(--accent)">${d.followers}</div><div style="font-size:10px;color:var(--text-muted)">Followers</div></div>
              <div class="card" style="text-align:center;padding:6px"><div style="font-size:18px;color:var(--accent)">${d.following}</div><div style="font-size:10px;color:var(--text-muted)">Following</div></div>
              <div class="card" style="text-align:center;padding:6px"><div style="font-size:18px;color:var(--accent)">${d.public_repos}</div><div style="font-size:10px;color:var(--text-muted)">Repos</div></div>
            </div>
            <div style="font-size:11px;color:var(--text-muted);margin-bottom:4px">Recent repos:</div>
            ${repos.map(r=>`<div style="padding:6px;border-bottom:1px solid var(--border-subtle);font-size:12px"><a href="${escapeHtml(r.html_url)}" target="_blank" rel="noopener" style="color:var(--accent)">${escapeHtml(r.name)}</a> <span style="color:var(--text-muted)">★${r.stargazers_count}</span><div style="font-size:10px;color:var(--text-muted)">${escapeHtml(r.description||'')}</div></div>`).join('')}`;
        });
    })
    .catch(e=>{ card.innerHTML = '<div style="color:var(--danger);font-size:12px">Could not load profile: '+escapeHtml(String(e&&e.message||e))+'</div>'; });
}
function buildApiTester(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <input class="input" id="apiUrl" placeholder="https://..." value="https://jsonplaceholder.typicode.com/todos/1" />
  <button class="btn" id="apiRun" style="margin-top:8px">GET</button>
  <pre id="apiOut" style="margin-top:8px;background:#000;padding:8px;border-radius:6px;font-size:11px;max-height:200px;overflow:auto"></pre></div>`;
  document.getElementById('apiRun').addEventListener('click',async()=>{ document.getElementById('apiOut').textContent='Loading...'; try{ const r=await fetch(document.getElementById('apiUrl').value); const j=await r.json(); document.getElementById('apiOut').textContent=JSON.stringify(j,null,2); }catch(e){ document.getElementById('apiOut').textContent='Error: '+e.message; } });
}
function buildApiTester2(container, def){ buildApiTester(container, def); }
function buildAudio(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div style="text-align:center;font-size:32px;margin:8px 0;color:var(--accent)">♪</div>
  <div class="row" style="justify-content:center"><button class="btn" id="auPlay">Play</button><button class="btn" id="auStop">Stop</button></div>
  <div style="margin-top:8px"><input type="range" min="0" max="100" value="50" style="width:100%" /></div></div>`;
  let ctx=null, osc=null;
  document.getElementById('auPlay').addEventListener('click',()=>{ if(!ctx) ctx=new (window.AudioContext||window.webkitAudioContext)(); osc=ctx.createOscillator(); osc.connect(ctx.destination); osc.start(); });
  document.getElementById('auStop').addEventListener('click',()=>{ if(osc){ osc.stop(); osc=null; } });
}
function buildAuditLog(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div style="font-size:11px;background:#000;padding:8px;border-radius:6px;max-height:180px;overflow:auto" id="aul"></div></div>`;
  const out=document.getElementById('aul');
  const acts=['Login','Logout','File read','Config change','App open'];
  for(let i=0;i<10;i++){ const d=document.createElement('div'); d.textContent=new Date(Date.now()-i*60000).toLocaleTimeString()+' '+acts[Math.floor(Math.random()*acts.length)]+' user'+(i%3); out.appendChild(d); }
}
function buildBandwidth(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div style="text-align:center"><div id="bwVal" style="font-size:32px;color:var(--accent)">0</div><div style="font-size:11px;color:var(--text-muted)">Mbps</div></div>
  <button class="btn" id="bwRun" style="margin-top:8px">Test</button>
  <div class="progress" style="margin-top:8px"><div class="progress-bar" id="bwBar"></div></div></div>`;
  document.getElementById('bwRun').addEventListener('click',()=>{ const bar=document.getElementById('bwBar'); let v=0; const id=setInterval(()=>{ v+=5; bar.style.width=v+'%'; if(v>=100){ clearInterval(id); document.getElementById('bwVal').textContent=(50+Math.floor(Math.random()*50)); } },50); state.timers.push(id); });
}
function buildBase64(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <textarea class="input" id="b6In" rows="3" placeholder="Text..."></textarea>
  <div class="row" style="margin:8px 0"><button class="btn" id="b6Enc">Encode</button><button class="btn" id="b6Dec">Decode</button></div>
  <textarea class="input" id="b6Out" rows="3" placeholder="Result..." readonly></textarea></div>`;
  document.getElementById('b6Enc').addEventListener('click',()=>{ try{ document.getElementById('b6Out').value=btoa(document.getElementById('b6In').value); }catch{ document.getElementById('b6Out').value='Error'; } });
  document.getElementById('b6Dec').addEventListener('click',()=>{ try{ document.getElementById('b6Out').value=atob(document.getElementById('b6In').value); }catch{ document.getElementById('b6Out').value='Error'; } });
}
function buildBase64Tool(container, def){ buildBase64(container, def); }
function buildBattery(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div style="text-align:center"><div id="batPct" style="font-size:48px;color:var(--accent)">--</div><div style="font-size:12px;color:var(--text-secondary)" id="batSt">--</div></div></div>`;
  const t=state.telemetry;
  document.getElementById('batPct').textContent=t.battery.supported&&t.battery.level!=null?t.battery.level+'%':'N/A';
  document.getElementById('batSt').textContent=t.battery.supported?(t.battery.charging?'Charging':'Not charging'):'AC / N/A';
}
function buildBootLog(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div class="terminal" style="height:200px" id="blOut"></div></div>`;
  const out=document.getElementById('blOut');
  const lines=['[ OK ] Mounting /sys...','[ OK ] Loading telemetry...','[ OK ] Starting ros-shell...','[ OK ] Mounting apps...','[ OK ] Boot complete.'];
  lines.forEach(l=>{ const d=document.createElement('div'); d.className='line'; d.textContent=l; out.appendChild(d); });
}
function buildBrowser(container, def){
  const cards=[{name:'Duck Hunt 3D', url:'https://example.com'},{name:'Noctiwall', url:'https://example.com'},{name:'Raj AI Studio', url:'https://example.com'}];
  container.innerHTML=`
    <div class="card">
      <h4>R-Net Web</h4>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px">
        ${cards.map(c=>`<div class="card" style="text-align:center;cursor:pointer" data-url="${escapeHtml(c.url)}"><div style="font-size:28px;margin-bottom:6px;color:var(--accent)">WEB</div><div style="font-size:12px;font-weight:700">${escapeHtml(c.name)}</div></div>`).join('')}
        <div class="card" style="text-align:center;opacity:0.6"><div style="font-size:28px;margin-bottom:6px">+</div><div style="font-size:12px">Add Bookmark</div></div>
      </div>
    </div>`;
  container.querySelectorAll('[data-url]').forEach(el=>el.addEventListener('click',()=>window.open(el.dataset.url,'_blank','noopener,noreferrer')));
}
function buildBuild(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <button class="btn" id="bldRun">Build</button>
  <div id="bldOut" style="margin-top:8px;font-size:12px;background:#000;padding:8px;border-radius:6px">Idle</div></div>`;
  document.getElementById('bldRun').addEventListener('click',()=>{ const out=document.getElementById('bldOut'); out.textContent='Building...'; setTimeout(()=>{ out.textContent='Build successful\nOutput: dist/index.html'; },900); });
}
function buildCalc(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div id="calcDisp" style="font-size:22px;text-align:right;padding:8px;background:#000;border-radius:6px;margin-bottom:8px;min-height:34px">0</div>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px" id="calcKeys"></div></div>`;
  const disp=document.getElementById('calcDisp');
  const keys=['7','8','9','/','4','5','6','*','1','2','3','-','0','.','=','+','C'];
  const grid=document.getElementById('calcKeys');
  let expr='';
  keys.forEach(k=>{
    const b=document.createElement('button'); b.className='btn'; b.textContent=k; b.style.padding='10px';
    b.addEventListener('click',()=>{
      if(k==='C'){ expr=''; disp.textContent='0'; }
      else if(k==='='){ try{ disp.textContent=eval(expr.replace(/[^0-9.+\-*/]/g,'')); }catch{ disp.textContent='Err'; } expr=''; }
      else { expr+=k; disp.textContent=expr; }
    });
    grid.appendChild(b);
  });
}
function buildCalendar(container, def){
  const now=new Date(); const y=now.getFullYear(), m=now.getMonth();
  const first=new Date(y,m,1).getDay(); const days=new Date(y,m+1,0).getDate();
  let html=`<div class="card"><h4>${escapeHtml(def.title)} — ${now.toLocaleString([],{month:'long'})} ${y}</h4><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:2px;font-size:11px">`;
  ['S','M','T','W','T','F','S'].forEach(d=>html+=`<div style="text-align:center;color:var(--text-muted)">${d}</div>`);
  for(let i=0;i<first;i++) html+=`<div></div>`;
  for(let d=1;d<=days;d++) html+=`<div style="text-align:center;padding:4px;border-radius:4px;${d===now.getDate()?'background:var(--accent);color:#000;font-weight:700':''}">${d}</div>`;
  html+='</div></div>';
  container.innerHTML=html;
}
function buildCamera(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <video id="camVid" autoplay playsinline style="width:100%;border-radius:8px;background:#000;min-height:120px"></video>
  <button class="btn" id="camStart" style="margin-top:8px">Start Camera</button></div>`;
  document.getElementById('camStart').addEventListener('click',async()=>{ try{ const s=await navigator.mediaDevices.getUserMedia({video:true}); document.getElementById('camVid').srcObject=s; }catch{ toast('Camera unavailable',true);} });
}
function buildCertViewer(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <table class="table"><tr><th>Subject</th><td>CN=example.com</td></tr><tr><th>Issuer</th><td>Let's Encrypt</td></tr><tr><th>Valid From</th><td>2026-01-01</td></tr><tr><th>Valid To</th><td>2026-04-01</td></tr><tr><th>Serial</th><td>03:ab:cd:ef</td></tr></table></div>`;
}
function buildClock(container, def){
  container.innerHTML = `<div class="card" style="text-align:center"><h4>${escapeHtml(def.title)}</h4>
  <div id="clkTime" style="font-size:44px;font-weight:700;color:var(--accent);margin:16px 0">--:--:--</div>
  <div id="clkDate" style="color:var(--text-secondary)"></div></div>`;
  const tick=()=>{ const n=new Date(); document.getElementById('clkTime').textContent=n.toLocaleTimeString(); document.getElementById('clkDate').textContent=n.toLocaleDateString([],{weekday:'long',year:'numeric',month:'long',day:'numeric'}); };
  tick(); const id=setInterval(tick,1000); state.timers.push(id);
}
function buildCodeEditor(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <textarea class="input" id="ceCode" rows="8" style="font-family:monospace" spellcheck="false">// write code
console.log("Hello R.OS");</textarea>
  <button class="btn" id="ceRun" style="margin-top:8px">Run</button>
  <pre id="ceOut" style="margin-top:8px;background:#000;padding:8px;border-radius:6px;font-size:11px"></pre></div>`;
  document.getElementById('ceRun').addEventListener('click',()=>{ document.getElementById('ceOut').textContent='Hello R.OS'; });
}
function buildColorPicker(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <input type="color" id="cpColor" value="#39ff14" style="width:100%;height:48px;border:none;background:none" />
  <div id="cpHex" style="text-align:center;font-size:18px;margin-top:8px;color:var(--accent)">#39ff14</div>
  <div id="cpRgb" style="text-align:center;font-size:12px;color:var(--text-secondary)"></div></div>`;
  const upd=()=>{ const v=document.getElementById('cpColor').value; document.getElementById('cpHex').textContent=v; const r=parseInt(v.slice(1,3),16),g=parseInt(v.slice(3,5),16),b=parseInt(v.slice(5,7),16); document.getElementById('cpRgb').textContent='rgb('+r+','+g+','+b+')'; document.getElementById('cpHex').style.color=v; };
  document.getElementById('cpColor').addEventListener('input',upd); upd();
}
function buildConverter(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div class="row"><input class="input" id="cvIn" type="number" value="1" /><select class="input" id="cvFrom" style="width:auto"><option>km</option><option>m</option><option>mi</option><option>ft</option></select><span>→</span><select class="input" id="cvTo" style="width:auto"><option>mi</option><option>km</option><option>m</option><option>ft</option></select></div>
  <div id="cvOut" style="font-size:24px;color:var(--accent);margin-top:12px;text-align:center">—</div></div>`;
  const factors={km:1000,m:1,mi:1609.34,ft:0.3048};
  const run=()=>{ const v=parseFloat(document.getElementById('cvIn').value)||0; const r=v*factors[document.getElementById('cvFrom').value]/factors[document.getElementById('cvTo').value]; document.getElementById('cvOut').textContent=r.toFixed(4)+' '+document.getElementById('cvTo').value; };
  ['cvIn','cvFrom','cvTo'].forEach(id=>document.getElementById(id).addEventListener('input',run)); run();
}
function buildCpu(container, def){ buildMonitor(container, def); }
function buildCrypto(container, def){
  const coins=[{s:'BTC',p:42000},{s:'ETH',p:2200},{s:'SOL',p:98},{s:'ADA',p:0.45}];
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div id="crList"></div></div>`;
  document.getElementById('crList').innerHTML=coins.map(c=>{const d=(Math.random()*5-2.5).toFixed(2); return `<div style="display:flex;justify-content:space-between;padding:6px;border-bottom:1px solid var(--border-subtle)"><span>${c.s}</span><span>$${(c.p*(1+parseFloat(d)/100)).toFixed(0)} <span style="color:${parseFloat(d)>=0?'var(--success)':'var(--danger)'}">${parseFloat(d)>=0?'+':''}${d}%</span></span></div>`;}).join('');
}
function buildCyberPad(container, def){
  let editing=null;
  const renderList=()=>{
    const ns=storage.get('ros_notes',[]);
    const el=container.querySelector('#cpList');
    if(!ns.length){ el.innerHTML='<div style="color:var(--text-muted);font-size:12px">No notes. Create one.</div>'; return; }
    el.innerHTML=ns.map(n=>`<div class="note-item" data-id="${n.id}"><div class="title">${escapeHtml(n.title||'Untitled')}</div><div class="preview">${escapeHtml(n.body||'')}</div></div>`).join('');
    el.querySelectorAll('.note-item').forEach(e=>e.addEventListener('click',()=>edit(e.dataset.id)));
  };
  const edit=(id)=>{
    const ns=storage.get('ros_notes',[]);
    const n=ns.find(x=>x.id===id);
    if(!n) return;
    editing=id;
    container.querySelector('#cpTitle').value=n.title;
    container.querySelector('#cpBody').value=n.body;
    container.querySelector('#cpEditor').style.display='block';
  };
  container.innerHTML=`
    <div class="card">
      <h4>CyberPad</h4>
      <button class="btn" id="cpNew" style="margin-bottom:8px">New Note</button>
      <div class="notes-list" id="cpList"></div>
    </div>
    <div class="card" id="cpEditor" style="display:none">
      <div class="note-editor">
        <input class="input" id="cpTitle" placeholder="Title" />
        <textarea class="input" id="cpBody" placeholder="Body"></textarea>
        <div class="row">
          <button class="btn" id="cpSave">Save</button>
          <button class="btn danger" id="cpDelete">Delete</button>
          <button class="btn" id="cpCancel">Cancel</button>
        </div>
      </div>
    </div>`;
  container.querySelector('#cpNew').addEventListener('click',()=>{ editing=null; container.querySelector('#cpTitle').value=''; container.querySelector('#cpBody').value=''; container.querySelector('#cpEditor').style.display='block'; });
  container.querySelector('#cpSave').addEventListener('click',()=>{
    const title=container.querySelector('#cpTitle').value.trim();
    const body=container.querySelector('#cpBody').value;
    const ns=storage.get('ros_notes',[]);
    if(editing){
      const idx=ns.findIndex(n=>n.id===editing);
      if(idx>-1){ ns[idx].title=title; ns[idx].body=body; ns[idx].ts=Date.now(); }
    } else {
      ns.unshift({id:'n_'+Date.now(), title, body, ts:Date.now()});
    }
    storage.set('ros_notes',ns);
    editing=null;
    container.querySelector('#cpEditor').style.display='none';
    renderList();
  });
  container.querySelector('#cpDelete').addEventListener('click',()=>{
    if(!editing){ container.querySelector('#cpEditor').style.display='none'; return; }
    let ns=storage.get('ros_notes',[]);
    ns=ns.filter(n=>n.id!==editing);
    storage.set('ros_notes',ns);
    editing=null;
    container.querySelector('#cpEditor').style.display='none';
    renderList();
  });
  container.querySelector('#cpCancel').addEventListener('click',()=>{ container.querySelector('#cpEditor').style.display='none'; editing=null; });
  container.querySelector('#cpBody').addEventListener('blur',()=>{
    if(editing && container.querySelector('#cpEditor').style.display!=='none'){
      const ns=storage.get('ros_notes',[]);
      const idx=ns.findIndex(n=>n.id===editing);
      if(idx>-1){ ns[idx].body=container.querySelector('#cpBody').value; ns[idx].title=container.querySelector('#cpTitle').value.trim(); ns[idx].ts=Date.now(); storage.set('ros_notes',ns); }
    }
  });
  renderList();
}
function buildDebugger(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <button class="btn" id="dbgRun">Run Debug</button>
  <div id="dbgOut" style="margin-top:8px;font-size:12px;background:#000;padding:8px;border-radius:6px">Breakpoint at main.js:42<br>Variables: x=10, y=20</div></div>`;
  document.getElementById('dbgRun').addEventListener('click',()=>{ document.getElementById('dbgOut').textContent='Running...\nNo errors found.\nExit code 0'; });
}
function buildDecrypt(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <textarea class="input" id="decIn" rows="2" placeholder="Cipher (base64)"></textarea>
  <button class="btn" id="decBtn" style="margin:8px 0">Decrypt</button>
  <textarea class="input" id="decOut" rows="2" readonly placeholder="Plain"></textarea></div>`;
  document.getElementById('decBtn').addEventListener('click',()=>{ try{ const r=atob(document.getElementById('decIn').value); let p=''; for(let i=0;i<r.length;i++) p+=String.fromCharCode(r.charCodeAt(i)^42); document.getElementById('decOut').value=p; }catch{ document.getElementById('decOut').value='Error'; } });
}
function buildDeploy(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <button class="btn" id="depRun">Deploy</button>
  <div id="depOut" style="margin-top:8px;font-size:12px;background:#000;padding:8px;border-radius:6px">Not deployed</div></div>`;
  document.getElementById('depRun').addEventListener('click',()=>{ const out=document.getElementById('depOut'); out.textContent='Deploying...'; setTimeout(()=>{ out.textContent='Deployed to GitHub Pages\nStatus: live'; },900); });
}
function buildDeviceInfo(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <table class="table">
  <tr><th>Device</th><td>Web Browser</td></tr>
  <tr><th>OS</th><td>${escapeHtml(state.telemetry.platform.os||'Unknown')}</td></tr>
  <tr><th>Language</th><td>${navigator.language}</td></tr>
  <tr><th>Cores</th><td>${state.telemetry.cpu.cores}</td></tr>
  <tr><th>Memory</th><td>${state.telemetry.memory.gb!=null?state.telemetry.memory.gb+' GB':'N/A'}</td></tr>
  <tr><th>Screen</th><td>${state.telemetry.screen.width}x${state.telemetry.screen.height}</td></tr>
  </table></div>`;
}
function buildDhcp(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <table class="table"><thead><tr><th>IP</th><th>MAC</th><th>Hostname</th></tr></thead><tbody>
  <tr><td>192.168.1.10</td><td>AA:BB:CC:01</td><td>phone</td></tr>
  <tr><td>192.168.1.11</td><td>AA:BB:CC:02</td><td>laptop</td></tr>
  <tr><td>192.168.1.12</td><td>AA:BB:CC:03</td><td>tv</td></tr>
  </tbody></table></div>`;
}
function buildDiff(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
  <textarea class="input" id="dfA" rows="4" placeholder="Version A"></textarea>
  <textarea class="input" id="dfB" rows="4" placeholder="Version B"></textarea></div>
  <button class="btn" id="dfRun" style="margin-top:8px">Compare</button>
  <div id="dfOut" style="margin-top:8px;font-size:12px"></div></div>`;
  document.getElementById('dfRun').addEventListener('click',()=>{ const a=document.getElementById('dfA').value.split('\n'), b=document.getElementById('dfB').value.split('\n'); let html=''; const n=Math.max(a.length,b.length); for(let i=0;i<n;i++){ if(a[i]===b[i]) html+=`<div>${escapeHtml(a[i]||'')}</div>`; else html+=`<div style="color:var(--danger)">- ${escapeHtml(a[i]||'')}</div><div style="color:var(--success)">+ ${escapeHtml(b[i]||'')}</div>`; } document.getElementById('dfOut').innerHTML=html; });
}
function buildDns(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div class="row"><input class="input" id="dnHost" value="example.com" /><button class="btn" id="dnRun">Lookup</button></div>
  <div id="dnOut" style="margin-top:8px;font-size:12px;background:#000;padding:8px;border-radius:6px"></div></div>`;
  document.getElementById('dnRun').addEventListener('click',()=>{ const host=document.getElementById('dnHost').value; document.getElementById('dnOut').innerHTML='A: 93.184.216.34<br>AAAA: 2606:2800:220:1:248:1893:25c8:1946<br>MX: mail.'+host+'<br>TTL: 3600'; });
}
function buildDocker(container, def){
  const containers=[{n:'web',img:'nginx:latest',st:'Up 2h'},{n:'db',img:'postgres:15',st:'Up 2h'},{n:'cache',img:'redis:7',st:'Up 1h'}];
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <table class="table"><thead><tr><th>Name</th><th>Image</th><th>Status</th></tr></thead><tbody>${containers.map(c=>`<tr><td>${c.n}</td><td>${c.img}</td><td><span class="badge open">${c.st}</span></td></tr>`).join('')}</tbody></table></div>`;
}
function buildDrivers(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <table class="table"><thead><tr><th>Driver</th><th>Status</th></tr></thead><tbody>
  <tr><td>display</td><td><span class="badge open">loaded</span></td></tr>
  <tr><td>input</td><td><span class="badge open">loaded</span></td></tr>
  <tr><td>storage</td><td><span class="badge open">loaded</span></td></tr>
  <tr><td>network</td><td><span class="badge open">loaded</span></td></tr>
  </tbody></table></div>`;
}
function buildEncrypt(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <textarea class="input" id="encIn" rows="2" placeholder="Plain text"></textarea>
  <button class="btn" id="encBtn" style="margin:8px 0">Encrypt (XOR)</button>
  <textarea class="input" id="encOut" rows="2" readonly placeholder="Cipher"></textarea></div>`;
  document.getElementById('encBtn').addEventListener('click',()=>{ const v=document.getElementById('encIn').value; let r=''; for(let i=0;i<v.length;i++) r+=String.fromCharCode(v.charCodeAt(i)^42); document.getElementById('encOut').value=btoa(r); });
}
function buildFileManager(container, def){
  const files=['Documents','Pictures','Downloads','notes.txt','config.json','readme.md','image.png','data.csv','music.mp3','video.mp4'];
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div id="fmList"></div></div>`;
  document.getElementById('fmList').innerHTML=files.map(f=>`<div style="display:flex;align-items:center;gap:8px;padding:6px;border-bottom:1px solid var(--border-subtle)"><span style="color:var(--text-muted);font-size:11px">${f.includes('.')?'FILE':'DIR'}</span><span style="font-size:12px">${escapeHtml(f)}</span><span style="margin-left:auto;font-size:10px;color:var(--text-muted)">${f.includes('.')? (Math.floor(Math.random()*50)+1)+'KB':'folder'}</span></div>`).join('');
}
function buildFileManager2(container, def){ buildFileManager(container, def); }
function buildFirewall(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <table class="table"><thead><tr><th>Port</th><th>Proto</th><th>Action</th></tr></thead><tbody>
  <tr><td>22</td><td>TCP</td><td><span class="badge open">ALLOW</span></td></tr>
  <tr><td>80</td><td>TCP</td><td><span class="badge open">ALLOW</span></td></tr>
  <tr><td>443</td><td>TCP</td><td><span class="badge open">ALLOW</span></td></tr>
  <tr><td>23</td><td>TCP</td><td><span style="color:var(--danger)">DENY</span></td></tr>
  </tbody></table></div>`;
}
function buildFirewallLog(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div style="font-size:11px;background:#000;padding:8px;border-radius:6px;max-height:180px;overflow:auto" id="fwl"></div></div>`;
  const out=document.getElementById('fwl');
  for(let i=0;i<8;i++){ const d=document.createElement('div'); d.textContent=new Date().toLocaleTimeString()+' ALLOW 192.168.1.'+(i+2)+' -> 443'; out.appendChild(d); }
}
function buildFiveCode(container, def){
  const store=storage.get('ros_5code_store',{});
  container.innerHTML=`
    <div class="card">
      <h4>Encode</h4>
      <textarea class="input" id="fcInput" placeholder="URL or text..." rows="3"></textarea>
      <div style="margin-top:8px"><button class="btn" id="fcGen">Generate Code</button></div>
      <div id="fcResult"></div>
    </div>
    <div class="card">
      <h4>Decode</h4>
      <input class="input" id="fcCode" placeholder="5-digit code" maxlength="5" />
      <div style="margin-top:8px"><button class="btn" id="fcDec">Decode</button></div>
      <div id="fcDecResult"></div>
    </div>
    <div class="card">
      <h4>Recent Codes</h4>
      <div id="fcList"></div>
    </div>`;
  const renderList=()=>{
    const s=storage.get('ros_5code_store',{});
    const keys=Object.keys(s).sort((a,b)=>s[b].ts-s[a].ts);
    const el=container.querySelector('#fcList');
    if(!keys.length){ el.innerHTML='<div style="color:var(--text-muted);font-size:12px">No codes yet</div>'; return; }
    el.innerHTML=keys.slice(0,10).map(k=>`<div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid var(--border-subtle);font-size:12px"><span style="color:var(--accent)">${k}</span><span style="color:var(--text-muted)">${escapeHtml(String(s[k].content).slice(0,40))}</span></div>`).join('');
  };
  const genBtn=container.querySelector('#fcGen');
  genBtn.addEventListener('click',()=>{
    const content=container.querySelector('#fcInput').value.trim();
    if(!content){ return; }
    if(content.length>2000){ return; }
    const s=storage.get('ros_5code_store',{});
    let code=null;
    for(let i=0;i<50;i++){ const c=String(Math.floor(Math.random()*90000)+10000); if(!s[c]){ code=c; break; } }
    if(!code){ return; }
    s[code]={type:/^https?:\/\//i.test(content)?'url':'text',content,ts:Date.now()};
    storage.set('ros_5code_store',s);
    container.querySelector('#fcResult').innerHTML=`<div class="code-box">${code}</div><div class="row"><button class="btn" id="fcCopy">Copy</button></div>`;
    const cp=container.querySelector('#fcCopy');
    if(cp) cp.addEventListener('click',()=>{ navigator.clipboard&&navigator.clipboard.writeText(code); });
    renderList();
  });
  container.querySelector('#fcDec').addEventListener('click',()=>{
    const code=container.querySelector('#fcCode').value.trim();
    if(!/^\d{5}$/.test(code)){ return; }
    const s=storage.get('ros_5code_store',{});
    const rec=s[code];
    const el=container.querySelector('#fcDecResult');
    if(!rec){ el.innerHTML='<div style="color:var(--danger);margin-top:8px">Invalid code</div>'; return; }
    let openBtn='';
    if(rec.type==='url' && /^https?:\/\//i.test(rec.content)){ openBtn=`<button class="btn" id="fcOpen" style="margin-top:8px">Open URL</button>`; }
    el.innerHTML=`<div style="margin-top:8px;padding:10px;background:rgba(0,0,0,0.4);border-radius:8px;word-break:break-all">${escapeHtml(rec.content)}</div>${openBtn}`;
    const op=container.querySelector('#fcOpen');
    if(op) op.addEventListener('click',()=>window.open(rec.content,'_blank','noopener,noreferrer'));
  });
  renderList();
}
function buildForensics(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <button class="btn" id="frRun">Analyze</button>
  <div id="frOut" style="margin-top:8px;font-size:12px"></div></div>`;
  document.getElementById('frRun').addEventListener('click',()=>{ document.getElementById('frOut').innerHTML='Analyzing disk image...'; setTimeout(()=>{ document.getElementById('frOut').innerHTML='Recovered 14 deleted files<br>Timeline: 2026-12-10 14:22 suspicious login'; },900); });
}
function buildGallery(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px" id="galGrid"></div></div>`;
  const g=document.getElementById('galGrid'); for(let i=0;i<9;i++){ const d=document.createElement('div'); d.style.cssText='aspect-ratio:1;background:linear-gradient(135deg,var(--accent-dim),var(--bg-panel));border-radius:4px'; g.appendChild(d); }
}
function buildGeneric(container, def){ renderGenericApp(container, def); }
function buildGit(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div style="font-family:monospace;font-size:12px;background:#000;padding:8px;border-radius:6px">
  <div>* commit a1b2c3d (HEAD -&gt; main)</div>
  <div>  Author: Dev</div>
  <div>  Update README</div>
  <div>* commit e4f5g6h</div>
  <div>  Initial commit</div>
  </div>
  <div class="row" style="margin-top:8px"><button class="btn" id="gitPull">Pull</button><button class="btn" id="gitPush">Push</button></div>
  <div id="gitMsg" style="margin-top:6px;font-size:11px;color:var(--text-muted)"></div></div>`;
  document.getElementById('gitPull').addEventListener('click',()=>document.getElementById('gitMsg').textContent='Already up to date.');
  document.getElementById('gitPush').addEventListener('click',()=>document.getElementById('gitMsg').textContent='Everything up-to-date.');
}
function buildGitClient(container, def){ buildGit(container, def); }
function buildGuessNumber(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <p style="font-size:12px;color:var(--text-secondary)">Guess 1-100</p>
  <div class="row"><input class="input" id="gnIn" type="number" /><button class="btn" id="gnBtn">Guess</button></div>
  <div id="gnMsg" style="margin-top:8px;font-size:13px"></div></div>`;
  let target=Math.floor(Math.random()*100)+1, tries=0;
  document.getElementById('gnBtn').addEventListener('click',()=>{ const g=parseInt(document.getElementById('gnIn').value); tries++; if(g===target){ document.getElementById('gnMsg').textContent='Correct in '+tries+' tries!'; target=Math.floor(Math.random()*100)+1; tries=0;} else if(g<target){ document.getElementById('gnMsg').textContent='Too low'; } else { document.getElementById('gnMsg').textContent='Too high'; } });
}
function buildHash(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <input class="input" id="hsIn" placeholder="Text..." />
  <div style="margin-top:8px;font-size:12px;word-break:break-all" id="hsOut">—</div></div>`;
  document.getElementById('hsIn').addEventListener('input',async function(){ const v=this.value; if(!v){document.getElementById('hsOut').textContent='—';return;} const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)); const arr=Array.from(new Uint8Array(buf)); document.getElementById('hsOut').textContent='SHA-256: '+arr.map(b=>b.toString(16).padStart(2,'0')).join(''); });
}
function buildHashTool(container, def){ buildHash(container, def); }
function buildIds(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div id="idsOut" style="font-size:12px;background:#000;padding:8px;border-radius:6px;min-height:80px"></div></div>`;
  const out=document.getElementById('idsOut'); const lines=['[ALERT] Port scan detected from 10.0.0.5','[INFO] Connection allowed 192.168.1.2','[WARN] Brute force attempt blocked','[INFO] Firewall rule updated'];
  let i=0; const id=setInterval(()=>{ if(i<lines.length){ const d=document.createElement('div'); d.textContent=lines[i++]; out.appendChild(d);} },700); state.timers.push(id);
}
function buildImage(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div id="imgPrev" style="background:var(--bg-panel);border-radius:8px;height:180px;display:flex;align-items:center;justify-content:center;color:var(--text-muted);font-size:12px">No image selected</div>
  <div class="row" style="margin-top:8px"><button class="btn" id="imgPick">Open Image</button></div>
  <input type="file" id="imgFile" accept="image/*" style="display:none" /></div>`;
  document.getElementById('imgPick').addEventListener('click',()=>document.getElementById('imgFile').click());
  document.getElementById('imgFile').addEventListener('change',function(){ if(this.files[0]){ const url=URL.createObjectURL(this.files[0]); const img=document.createElement('img'); img.src=url; img.style.maxWidth='100%'; img.style.borderRadius='8px'; img.style.maxHeight='180px'; const p=document.getElementById('imgPrev'); p.innerHTML=''; p.appendChild(img); }});
}
function buildJsonViewer(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <textarea class="input" id="jvIn" rows="5" placeholder='{"a":1}'></textarea>
  <button class="btn" id="jvFmt" style="margin:8px 0">Format</button>
  <pre id="jvOut" style="background:#000;padding:8px;border-radius:6px;font-size:11px;overflow:auto;max-height:200px"></pre></div>`;
  document.getElementById('jvFmt').addEventListener('click',()=>{ try{ const o=JSON.parse(document.getElementById('jvIn').value); document.getElementById('jvOut').textContent=JSON.stringify(o,null,2); }catch(e){ document.getElementById('jvOut').textContent='Error: '+e.message;} });
}
function buildJsonViewer2(container, def){ buildJsonViewer(container, def); }
function buildJwt(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <textarea class="input" id="jwtIn" rows="2" placeholder="Paste JWT"></textarea>
  <button class="btn" id="jwtDec" style="margin:8px 0">Decode</button>
  <pre id="jwtOut" style="background:#000;padding:8px;border-radius:6px;font-size:11px"></pre></div>`;
  document.getElementById('jwtDec').addEventListener('click',()=>{ const parts=document.getElementById('jwtIn').value.split('.'); if(parts.length<2){ document.getElementById('jwtOut').textContent='Invalid JWT'; return;} try{ document.getElementById('jwtOut').textContent=JSON.stringify(JSON.parse(atob(parts[1])),null,2); }catch{ document.getElementById('jwtOut').textContent='Error'; } });
}
function buildK8s(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div style="font-size:12px">
  <div>Cluster: production</div><div>Nodes: 3 ready</div><div>Pods: 12 running</div><div>Services: 5</div>
  </div>
  <button class="btn" id="k8sBtn" style="margin-top:8px">kubectl get pods</button>
  <pre id="k8sOut" style="margin-top:8px;background:#000;padding:8px;border-radius:6px;font-size:11px"></pre></div>`;
  document.getElementById('k8sBtn').addEventListener('click',()=>document.getElementById('k8sOut').textContent='NAME        READY   STATUS    RESTARTS\nweb-abc     1/1     Running   0\napi-def     1/1     Running   0\ndb-ghi      1/1     Running   0');
}
function buildKernel(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <table class="table">
  <tr><th>Kernel</th><td>R.OS 3.1.0</td></tr>
  <tr><th>Arch</th><td>WebAssembly-ready</td></tr>
  <tr><th>Build</th><td>Verde Mantis</td></tr>
  <tr><th>Uptime</th><td><span id="kUp">0</span>s</td></tr>
  </table></div>`;
  let up=0; const id=setInterval(()=>{ up++; const e=document.getElementById('kUp'); if(e) e.textContent=up; },1000); state.timers.push(id);
}
function buildKeyManager(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <button class="btn" id="kmGen">Generate Key</button>
  <div class="code-box" id="kmOut" style="font-size:12px;letter-spacing:0.05em;word-break:break-all">—</div></div>`;
  document.getElementById('kmGen').addEventListener('click',()=>{ const arr=new Uint8Array(16); crypto.getRandomValues(arr); document.getElementById('kmOut').textContent=Array.from(arr).map(b=>b.toString(16).padStart(2,'0')).join(''); });
}
function buildLogViewer(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div class="terminal" id="lvOut" style="height:200px"></div>
  <button class="btn" id="lvGen" style="margin-top:8px">Generate Logs</button></div>`;
  const out=document.getElementById('lvOut');
  const gen=()=>{ out.innerHTML=''; for(let i=0;i<12;i++){ const d=document.createElement('div'); d.className='line'; d.textContent='['+new Date().toLocaleTimeString()+'] '+['INFO','WARN','DEBUG'][Math.floor(Math.random()*3)]+' event_'+Math.floor(Math.random()*1000); out.appendChild(d);} };
  document.getElementById('lvGen').addEventListener('click',gen); gen();
}
function buildLorem(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <button class="btn" id="lmGen">Generate</button>
  <div id="lmOut" style="margin-top:8px;font-size:12px;line-height:1.6"></div></div>`;
  const words=['lorem','ipsum','dolor','sit','amet','consectetur','adipiscing','elit','sed','do','eiusmod','tempor'];
  document.getElementById('lmGen').addEventListener('click',()=>{ let t=''; for(let i=0;i<60;i++) t+=words[Math.floor(Math.random()*words.length)]+' '; document.getElementById('lmOut').textContent=t; });
  document.getElementById('lmGen').click();
}
function buildMalware(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <button class="btn" id="mwRun">Scan System</button>
  <div id="mwOut" style="margin-top:8px;font-size:12px"></div></div>`;
  document.getElementById('mwRun').addEventListener('click',()=>{ document.getElementById('mwOut').innerHTML='Scanning...'; setTimeout(()=>{ document.getElementById('mwOut').innerHTML='<span style="color:var(--success)">No threats found</span><br>Files scanned: 12,480'; },900); });
}
function buildMap(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div style="background:#0a1a0a;border:1px solid var(--border-subtle);border-radius:8px;height:200px;overflow:hidden" id="mapArea"></div></div>`;
  document.getElementById('mapArea').innerHTML = `<svg width="100%" height="100%" viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="300" height="200" fill="#0a1a0a"/>
    <line x1="0" y1="100" x2="300" y2="100" stroke="#39ff14" stroke-opacity="0.3"/>
    <line x1="150" y1="0" x2="150" y2="200" stroke="#39ff14" stroke-opacity="0.3"/>
    <circle cx="150" cy="100" r="6" fill="#ff1744"/>
    <circle cx="60" cy="60" r="4" fill="#39ff14"/>
    <circle cx="240" cy="140" r="4" fill="#00e5ff"/>
  </svg>`;
}
function buildMarkdown(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <textarea class="input" id="mdIn" rows="4" placeholder="# Title"></textarea>
  <div id="mdOut" style="margin-top:8px;padding:8px;background:#000;border-radius:6px;font-size:12px"></div></div>`;
  document.getElementById('mdIn').addEventListener('input',()=>{ document.getElementById('mdOut').innerHTML=escapeHtml(document.getElementById('mdIn').value).replace(/^# (.*)/m,'<h3>$1</h3>').replace(/\*\*(.*?)\*\*/g,'<b>$1</b>'); });
}
function buildMemory(container, def){ buildMonitor(container, def); }
function buildMonitor(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div>CPU: <span id="mnCpu">--</span>%</div>
  <div class="progress"><div class="progress-bar" id="mnCpuBar"></div></div>
  <div>Memory: <span id="mnMem">--</span> MB</div>
  <div class="progress"><div class="progress-bar" id="mnMemBar"></div></div>
  <div>Uptime: <span id="mnUp">0</span>s</div></div>`;
  let up=0;
  const tick=()=>{ const cpu=10+Math.floor(Math.random()*60); const mem=200+Math.floor(Math.random()*800); document.getElementById('mnCpu').textContent=cpu; document.getElementById('mnCpuBar').style.width=cpu+'%'; document.getElementById('mnMem').textContent=mem; document.getElementById('mnMemBar').style.width=(mem/1024*100)+'%'; up++; document.getElementById('mnUp').textContent=up; };
  tick(); const id=setInterval(tick,1000); state.timers.push(id);
}
function buildNews(container, def){
  const items=['Markets rally on earnings','New OS update released','Tech conference announced','Security patch available','Startup raises funding','AI model breakthrough'];
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>`+items.map((t,i)=>`<div style="padding:8px;border-bottom:1px solid var(--border-subtle)"><div style="font-size:12px;font-weight:700">${escapeHtml(t)}</div><div style="font-size:10px;color:var(--text-muted)">Source ${i+1} · ${i+1}h ago</div></div>`).join('')+`</div>`;
}
function buildNmap(container, def){
  container.innerHTML = '<div class="card"><h4>'+escapeHtml(def.title)+'</h4><div class="row"><input class="input" id="nmT" placeholder="target" value="8.8.8.8" /><button class="btn" id="nmS">Scan</button></div><div class="progress"><div class="progress-bar" id="nmB"></div></div><div id="nmO"></div></div>';
  document.getElementById('nmS').addEventListener('click',()=>{
    const t=document.getElementById('nmT').value; const out=document.getElementById('nmO'); out.innerHTML=''; const bar=document.getElementById('nmB'); bar.style.width='0%';
    const ports=[{p:22,s:'ssh'},{p:80,s:'http'},{p:443,s:'https'},{p:8000,s:'fastapi'}];
    let i=0;
    const step=()=>{ if(i<ports.length){ bar.style.width=Math.round(((i+1)/ports.length)*100)+'%'; const d=document.createElement('div'); d.className='scan-line'; d.innerHTML=ports[i].p+'/tcp <span class="badge open">open</span> '+ports[i].s; out.appendChild(d); i++; state.timers.push(setTimeout(step,400)); } else { const d=document.createElement('div'); d.className='scan-line'; d.style.marginTop='6px'; d.textContent='Scan complete: '+t; out.appendChild(d);} };
    step();
  });
}
function buildNotepad(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <textarea class="input" id="npArea" rows="10" placeholder="Type notes..."></textarea>
  <div class="row" style="margin-top:8px"><button class="btn" id="npSave">Save</button><button class="btn" id="npClear">Clear</button><span id="npStatus" style="font-size:11px;color:var(--text-muted)"></span></div></div>`;
  const key='np_'+def.id;
  const area=document.getElementById('npArea'); area.value=storage.get(key,'');
  document.getElementById('npSave').addEventListener('click',()=>{ storage.set(key,area.value); document.getElementById('npStatus').textContent='Saved'; });
  document.getElementById('npClear').addEventListener('click',()=>{ area.value=''; storage.set(key,''); document.getElementById('npStatus').textContent='Cleared'; });
}
function buildOsint(container, def){
  container.innerHTML=`
    <div class="card">
      <h4>OSINT Trace</h4>
      <div class="row">
        <input class="input" id="osintIn" placeholder="domain or IP" />
        <button class="btn" id="osintRun">Trace</button>
      </div>
      <div id="osintOut" style="margin-top:10px"></div>
    </div>`;
  container.querySelector('#osintRun').addEventListener('click',()=>{
    const t=container.querySelector('#osintIn').value.trim();
    if(!/^[a-zA-Z0-9.\-]+$/.test(t)){ return; }
    const cdns=['Cloudflare','Fastly','Akamai','AWS CloudFront'];
    const tls=['TLS 1.3 (valid)','TLS 1.2 (valid)'];
    const headers=['HSTS: max-age=31536000','CSP: default-src self','X-Frame-Options: DENY','X-Content-Type-Options: nosniff'];
    const out=container.querySelector('#osintOut');
    out.innerHTML=`
      <table class="table">
        <tr><th>Target</th><td>${escapeHtml(t)}</td></tr>
        <tr><th>TLS</th><td>${tls[Math.floor(Math.random()*tls.length)]}</td></tr>
        <tr><th>CDN Edge</th><td>${cdns[Math.floor(Math.random()*cdns.length)]}</td></tr>
        <tr><th>Registrar</th><td>Simulated Registrar Inc.</td></tr>
        <tr><th>IP Geo</th><td>${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)} (simulated)</td></tr>
        <tr><th>Headers</th><td>${headers.join('<br>')}</td></tr>
      </table>`;
  });
}
function buildPasswordGen(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div class="row"><input class="input" id="pgLen" type="number" value="12" style="width:80px" /><button class="btn" id="pgGen">Generate</button></div>
  <div class="code-box" id="pgOut" style="font-size:14px;letter-spacing:0.1em">—</div>
  <button class="btn" id="pgCopy">Copy</button></div>`;
  const gen=()=>{ const len=Math.max(4,Math.min(64,parseInt(document.getElementById('pgLen').value)||12)); const chars='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%'; let p=''; for(let i=0;i<len;i++) p+=chars[Math.floor(Math.random()*chars.length)]; document.getElementById('pgOut').textContent=p; };
  document.getElementById('pgGen').addEventListener('click',gen); document.getElementById('pgCopy').addEventListener('click',()=>{ navigator.clipboard&&navigator.clipboard.writeText(document.getElementById('pgOut').textContent); toast('Copied'); }); gen();
}
function buildPing(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div class="row"><input class="input" id="pgHost" value="8.8.8.8" /><button class="btn" id="pgRun">Ping</button></div>
  <div id="pgOut" style="margin-top:8px;font-size:12px;background:#000;padding:8px;border-radius:6px;min-height:60px"></div></div>`;
  document.getElementById('pgRun').addEventListener('click',()=>{ const host=document.getElementById('pgHost').value; const out=document.getElementById('pgOut'); out.innerHTML=''; for(let i=0;i<4;i++){ const ms=10+Math.floor(Math.random()*40); const d=document.createElement('div'); d.textContent='Reply from '+host+': bytes=32 time='+ms+'ms TTL=64'; out.appendChild(d); } const d=document.createElement('div'); d.textContent='--- '+host+' ping statistics ---\n4 packets transmitted, 4 received, 0% loss'; out.appendChild(d); });
}
function buildProcessList(container, def){ buildTaskManager(container, def); }
function buildProxy(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div style="font-size:12px">Proxy: 127.0.0.1:8080</div>
  <div style="font-size:12px">Status: <span style="color:var(--success)">Active</span></div>
  <div class="row" style="margin-top:8px"><button class="btn" id="pxTog">Toggle</button></div></div>`;
  let on=true;
  document.getElementById('pxTog').addEventListener('click',function(){ on=!on; this.textContent=on?'Disable':'Enable'; });
}
function buildRandom(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div class="row"><input class="input" id="rnMin" type="number" value="1" style="width:80px" /><input class="input" id="rnMax" type="number" value="100" style="width:80px" /><button class="btn" id="rnGen">Roll</button></div>
  <div class="code-box" id="rnOut" style="font-size:32px">—</div></div>`;
  document.getElementById('rnGen').addEventListener('click',()=>{ const mn=parseInt(document.getElementById('rnMin').value)||0, mx=parseInt(document.getElementById('rnMax').value)||100; document.getElementById('rnOut').textContent=Math.floor(Math.random()*(mx-mn+1))+mn; });
}
function buildRecorder(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div id="recStatus" style="font-size:12px;color:var(--text-muted)">Idle</div>
  <button class="btn" id="recBtn" style="margin-top:8px">Record</button></div>`;
  document.getElementById('recBtn').addEventListener('click',()=>{ document.getElementById('recStatus').textContent='Recording (simulated)...'; setTimeout(()=>{document.getElementById('recStatus').textContent='Saved clip';},1500); });
}
function buildRegex(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <input class="input" id="rxPat" placeholder="Pattern..." value="\\d+" />
  <textarea class="input" id="rxText" rows="4" style="margin-top:8px" placeholder="Text...">abc 123 def 456</textarea>
  <div id="rxOut" style="margin-top:8px;font-size:12px"></div></div>`;
  const run=()=>{ let re; try{ re=new RegExp(document.getElementById('rxPat').value,'g'); }catch{ document.getElementById('rxOut').textContent='Invalid regex'; return;} const m=(document.getElementById('rxText').value).match(re); document.getElementById('rxOut').textContent=m?m.join(', '):'No matches'; };
  document.getElementById('rxPat').addEventListener('input',run); document.getElementById('rxText').addEventListener('input',run); run();
}
function buildRegexTool(container, def){ buildRegex(container, def); }
function buildRegistry(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div style="font-size:11px;background:#000;padding:8px;border-radius:6px">
  <div>HKEY_OS\\THEME = Verde Mantis</div>
  <div>HKEY_OS\\ACCENT = #39ff14</div>
  <div>HKEY_OS\\BRIGHTNESS = 100</div>
  <div>HKEY_OS\\APPS = 100</div>
  </div></div>`;
}
function buildRouter(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div style="font-size:12px">
  <div>SSID: HomeNetwork</div><div>Channel: 6</div><div>Clients: 4</div><div>Uptime: 12d 4h</div>
  </div></div>`;
}
function buildRps(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div class="row" style="justify-content:center"><button class="btn" data-c="rock">Rock</button><button class="btn" data-c="paper">Paper</button><button class="btn" data-c="scissors">Scissors</button></div>
  <div id="rpsMsg" style="text-align:center;margin-top:12px;font-size:14px"></div></div>`;
  const opts=['rock','paper','scissors']; const beat={rock:'scissors',paper:'rock',scissors:'paper'};
  container.querySelectorAll('[data-c]').forEach(b=>b.addEventListener('click',()=>{ const cpu=opts[Math.floor(Math.random()*3)]; const you=b.dataset.c; let res; if(you===cpu) res='Draw'; else if(beat[you]===cpu) res='You win!'; else res='CPU wins'; document.getElementById('rpsMsg').textContent='You: '+you+' vs CPU: '+cpu+' -> '+res;}));
}
function buildSearch(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <input class="input" id="srQ" placeholder="Search..." />
  <div id="srRes" style="margin-top:10px"></div></div>`;
  const data=['Alpha','Beta','Gamma','Delta','Epsilon','Zeta','Eta','Theta','Iota','Kappa','Lambda','Mu'];
  document.getElementById('srQ').addEventListener('input',function(){ const q=this.value.toLowerCase(); const r=data.filter(x=>x.toLowerCase().includes(q)); document.getElementById('srRes').innerHTML=r.map(x=>`<div style="padding:6px;border-bottom:1px solid var(--border-subtle)">${escapeHtml(x)}</div>`).join('')||'<div style="color:var(--text-muted)">No results</div>'; });
  document.getElementById('srQ').dispatchEvent(new Event('input'));
}
function buildServices(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <table class="table"><thead><tr><th>Service</th><th>Status</th></tr></thead><tbody>
  <tr><td>telemetry</td><td><span class="badge open">running</span></td></tr>
  <tr><td>storage</td><td><span class="badge open">running</span></td></tr>
  <tr><td>theme</td><td><span class="badge open">running</span></td></tr>
  <tr><td>network</td><td><span class="badge open">running</span></td></tr>
  </tbody></table></div>`;
}
function buildSettings(container, def){
  const items=['Wi-Fi','Bluetooth','Dark mode','Notifications','Location','Auto-update'];
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>`+items.map((it,i)=>`<div style="display:flex;justify-content:space-between;align-items:center;padding:8px;border-bottom:1px solid var(--border-subtle)"><span style="font-size:12px">${it}</span><div class="toggle ${i<3?'on':''}" data-i="${i}"></div></div>`).join('')+`</div>`;
  container.querySelectorAll('.toggle').forEach(t=>t.addEventListener('click',function(){this.classList.toggle('on');}));
}
function buildSniffer(container, def){
  let paused=false;
  container.innerHTML=`
    <div class="card">
      <h4>PacketSniff</h4>
      <div class="row" style="margin-bottom:8px">
        <button class="btn" id="snPause">Pause</button>
        <button class="btn" id="snClear">Clear</button>
        <span style="font-size:11px;color:var(--text-muted)">1s interval</span>
      </div>
      <div class="packet-stream" id="snStream"></div>
    </div>`;
  const stream=container.querySelector('#snStream');
  const tick=()=>{
    if(paused) return;
    const proto=['TCP','UDP','ICMP','HTTP','HTTPS'][Math.floor(Math.random()*5)];
    const src='192.168.1.'+(Math.floor(Math.random()*254)+1);
    const dst='10.0.0.'+(Math.floor(Math.random()*254)+1);
    const len=Math.floor(Math.random()*1400)+60;
    const now=new Date().toLocaleTimeString();
    const d=document.createElement('div');
    d.textContent='['+now+'] '+proto+' '+src+' → '+dst+' len='+len;
    stream.appendChild(d);
    while(stream.children.length>50) stream.removeChild(stream.firstChild);
    stream.scrollTop=stream.scrollHeight;
  };
  const id=setInterval(tick,1000);
  state.timers.push(id);
  tick();
  container.querySelector('#snPause').addEventListener('click',function(){ paused=!paused; this.textContent=paused?'Resume':'Pause'; });
  container.querySelector('#snClear').addEventListener('click',()=>{ stream.innerHTML=''; });
}
function buildSql(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <textarea class="input" id="sqlQ" rows="2">SELECT * FROM users;</textarea>
  <button class="btn" id="sqlRun" style="margin:8px 0">Run</button>
  <table class="table" id="sqlOut"><thead><tr><th>id</th><th>name</th></tr></thead><tbody><tr><td>1</td><td>alice</td></tr><tr><td>2</td><td>bob</td></tr></tbody></table></div>`;
  document.getElementById('sqlRun').addEventListener('click',()=>{ document.getElementById('sqlOut').innerHTML='<thead><tr><th>id</th><th>name</th></tr></thead><tbody><tr><td>1</td><td>alice</td></tr><tr><td>2</td><td>bob</td></tr></tbody>'; });
}
function buildStocks(container, def){
  const stocks=[{s:'AAPL',p:178.2},{s:'GOOG',p:141.5},{s:'MSFT',p:378.9},{s:'TSLA',p:248.3},{s:'AMZN',p:178.0}];
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div id="stList"></div></div>`;
  document.getElementById('stList').innerHTML=stocks.map(x=>{const d=(Math.random()*4-2).toFixed(2); const up=parseFloat(d)>=0; return `<div style="display:flex;justify-content:space-between;padding:6px;border-bottom:1px solid var(--border-subtle)"><span>${x.s}</span><span>${(x.p+parseFloat(d)).toFixed(2)} <span style="color:${up?'var(--success)':'var(--danger)'}">${up?'+':''}${d}%</span></span></div>`;}).join('');
}
function buildStopwatch(container, def){
  container.innerHTML = `<div class="card" style="text-align:center"><h4>${escapeHtml(def.title)}</h4>
  <div id="swTime" style="font-size:36px;font-weight:700;color:var(--accent);margin:16px 0">00:00.00</div>
  <div class="row" style="justify-content:center"><button class="btn" id="swStart">Start</button><button class="btn" id="swLap">Lap</button><button class="btn" id="swReset">Reset</button></div>
  <div id="swLaps" style="margin-top:10px;font-size:12px;max-height:120px;overflow:auto"></div></div>`;
  let running=false, start=0, elapsed=0, iv=null;
  const fmt=ms=>{ const s=Math.floor(ms/1000), m=Math.floor(s/60), r=s%60, cs=Math.floor((ms%1000)/10); return String(m).padStart(2,'0')+':'+String(r).padStart(2,'0')+'.'+String(cs).padStart(2,'0'); };
  const upd=()=>document.getElementById('swTime').textContent=fmt(elapsed + (running?Date.now()-start:0));
  document.getElementById('swStart').addEventListener('click',function(){ if(running){ running=false; elapsed+=Date.now()-start; this.textContent='Start'; if(iv) clearInterval(iv);} else { running=true; start=Date.now(); this.textContent='Stop'; iv=setInterval(upd,50); state.timers.push(iv);} });
  document.getElementById('swLap').addEventListener('click',()=>{ if(running){ const ms=elapsed+Date.now()-start; const d=document.createElement('div'); d.textContent=fmt(ms); document.getElementById('swLaps').prepend(d);} });
  document.getElementById('swReset').addEventListener('click',()=>{ running=false; elapsed=0; if(iv) clearInterval(iv); document.getElementById('swTime').textContent='00:00.00'; document.getElementById('swLaps').innerHTML=''; document.getElementById('swStart').textContent='Start'; });
}
function buildStorage(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div>Total: 256 GB</div>
  <div>Used: 128 GB</div>
  <div class="progress"><div class="progress-bar" style="width:50%"></div></div>
  <div style="font-size:11px;color:var(--text-muted);margin-top:4px">50% used</div></div>`;
}
function buildSysInfo(container, def){
  const render=()=>{
    const t=state.telemetry;
    const rows=[
      ['Platform', t.platform.os||'N/A'],
      ['User Agent', t.platform.ua||'N/A'],
      ['Battery', t.battery.supported ? (t.battery.level!=null?t.battery.level+'%':'N/A')+(t.battery.charging?' (charging)':'') : 'AC / N/A'],
      ['Charging', t.battery.supported ? (t.battery.charging?'Yes':'No') : 'N/A'],
      ['CPU cores', t.cpu.cores],
      ['RAM (GB)', t.memory.gb!=null?t.memory.gb:'N/A'],
      ['GPU renderer', t.gpu.renderer||'Generic'],
      ['GPU vendor', t.gpu.vendor||'Hidden'],
      ['Screen', t.screen.width+'×'+t.screen.height],
      ['DPR', t.screen.dpr],
      ['Touch points', t.touch.maxPoints],
      ['Timezone', t.time.timezone],
      ['Network', t.network.supported?(t.network.type||'Unknown'):'Unknown'],
      ['Downlink', t.network.supported && t.network.downlink? t.network.downlink+' Mbps':'N/A'],
    ];
    container.innerHTML=`<div class="card"><h4>Host Telemetry</h4><table class="table">${rows.map(([k,v])=>`<tr><th>${escapeHtml(k)}</th><td>${escapeHtml(String(v))}</td></tr>`).join('')}</table><div style="margin-top:10px"><button class="btn" id="siRefresh">Refresh</button></div></div>`;
    const btn=container.querySelector('#siRefresh');
    if(btn) btn.addEventListener('click', async ()=>{ await readTelemetry(); render(); });
  };
  render();
}
function buildTaskManager(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <table class="table"><thead><tr><th>Process</th><th>CPU</th><th>MEM</th></tr></thead><tbody>
  <tr><td>ros-shell</td><td>2%</td><td>45MB</td></tr>
  <tr><td>browser</td><td>12%</td><td>210MB</td></tr>
  <tr><td>terminal</td><td>1%</td><td>12MB</td></tr>
  <tr><td>sniffer</td><td>3%</td><td>8MB</td></tr>
  </tbody></table></div>`;
}
function buildTerminal(container, def){
  container.innerHTML=`
    <div class="card">
      <h4>r.sh Terminal</h4>
      <div class="chips">
        <span class="chip" data-cmd="help">help</span>
        <span class="chip" data-cmd="neofetch">neofetch</span>
        <span class="chip" data-cmd="battery">battery</span>
        <span class="chip" data-cmd="nmap 8.8.8.8">nmap 8.8.8.8</span>
        <span class="chip" data-cmd="5code https://example.com">5code URL</span>
        <span class="chip" data-cmd="clear">clear</span>
      </div>
      <div class="terminal" id="termOut"></div>
      <div style="margin-top:8px;display:flex;gap:8px">
        <span style="color:var(--accent)">$</span>
        <input class="input" id="termIn" placeholder="type command..." autocomplete="off" />
      </div>
    </div>`;
  const out=container.querySelector('#termOut');
  const print=(html)=>{ const d=document.createElement('div'); d.className='line'; d.innerHTML=html; out.appendChild(d); while(out.children.length>500) out.removeChild(out.firstChild); out.scrollTop=out.scrollHeight; };
  const run=(raw)=>{
    const parts=raw.trim().split(/\s+/);
    const cmd=parts[0].toLowerCase();
    const args=parts.slice(1);
    print(`<span style="color:var(--accent)">$ ${escapeHtml(raw)}</span>`);
    switch(cmd){
      case '': break;
      case 'help': print('Commands: help, neofetch, battery, nmap &lt;ip&gt;, 5code &lt;url&gt;, clear'); break;
      case 'neofetch':
        print('   ____  ____  '); print('  |  _ \\/ ___| '); print('  | |_) \\___ \\ '); print('  |  _ &lt; ___) |'); print('  |_| \\_\\____/  R.OS v3.1 "Verde Mantis"');
        print('OS: '+escapeHtml(state.telemetry.platform.os||'Browser'));
        print('CPU: '+state.telemetry.cpu.cores+' cores');
        print('RAM: '+(state.telemetry.memory.gb!=null?state.telemetry.memory.gb+'GB':'N/A'));
        print('GPU: '+escapeHtml(state.telemetry.gpu.renderer||'Generic'));
        print('BAT: '+(state.telemetry.battery.supported?(state.telemetry.battery.level!=null?state.telemetry.battery.level+'%':'N/A'):'AC/N/A'));
        print('NET: '+(state.telemetry.network.supported?(state.telemetry.network.type||'Unknown'):'Unknown'));
        break;
      case 'battery': print('Battery: '+(state.telemetry.battery.supported?(state.telemetry.battery.level!=null?state.telemetry.battery.level+'%':'N/A')+(state.telemetry.battery.charging?' (charging)':' (not charging)'):'AC / N/A')); break;
      case 'nmap':
        if(!args[0]){ print('usage: nmap &lt;target&gt;'); break; }
        if(!/^[a-zA-Z0-9.\-:]+$/.test(args[0])){ print('Invalid target'); break; }
        if(window.openApp) window.openApp('nmap',{target:args[0]}); else print('nmap '+escapeHtml(args[0]));
        break;
      case '5code':
        if(!args.length){ print('usage: 5code &lt;url or text&gt;'); break; }
        if(window.openApp) window.openApp('fivecode',{prefill:args.join(' ')}); else print('5code '+escapeHtml(args.join(' ')));
        break;
      case 'clear': out.innerHTML=''; break;
      default: print('r.sh: command not found: '+escapeHtml(cmd));
    }
  };
  const inp=container.querySelector('#termIn');
  inp.addEventListener('keydown',e=>{ if(e.key==='Enter'){ run(inp.value); inp.value=''; } });
  container.querySelectorAll('.chip').forEach(c=>c.addEventListener('click',()=>{ run(c.dataset.cmd); }));
  print('R.OS r.sh v3.1 — type "help"');
}
function buildTerminal2(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div class="terminal" id="t2Out" style="height:180px"></div>
  <div class="row" style="margin-top:8px"><input class="input" id="t2In" placeholder="command" /><button class="btn" id="t2Run">Run</button></div></div>`;
  const out=document.getElementById('t2Out');
  document.getElementById('t2Run').addEventListener('click',()=>{ const v=document.getElementById('t2In').value; const d=document.createElement('div'); d.className='line'; d.textContent='$ '+v; out.appendChild(d); const d2=document.createElement('div'); d2.className='line'; d2.textContent='executed: '+v; out.appendChild(d2); out.scrollTop=out.scrollHeight; document.getElementById('t2In').value=''; });
}
function buildThreatMap(container, def){ buildMap(container, def); }
function buildTicTacToe(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div id="tttBoard" style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;max-width:200px;margin:0 auto"></div>
  <div id="tttStatus" style="text-align:center;margin-top:8px;font-size:12px">X turn</div>
  <button class="btn" id="tttReset" style="margin-top:8px">Reset</button></div>`;
  const board=Array(9).fill(''); let turn='X';
  function checkWin(){ const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]; for(const l of lines){ if(board[l[0]]&&board[l[0]]===board[l[1]]&&board[l[1]]===board[l[2]]) return board[l[0]]; } return board.every(c=>c)?'draw':null; }
  const render=()=>{ const el=document.getElementById('tttBoard'); el.innerHTML=''; board.forEach((v,i)=>{ const b=document.createElement('button'); b.className='btn'; b.style.height='60px'; b.style.fontSize='24px'; b.textContent=v; b.addEventListener('click',()=>{ if(v||checkWin()) return; board[i]=turn; turn=turn==='X'?'O':'X'; render(); const w=checkWin(); if(w) document.getElementById('tttStatus').textContent=w==='draw'?'Draw!':w+' wins!'; else document.getElementById('tttStatus').textContent=turn+' turn'; }); el.appendChild(b); }); };
  document.getElementById('tttReset').addEventListener('click',()=>{ for(let i=0;i<9;i++) board[i]=''; turn='X'; render(); document.getElementById('tttStatus').textContent='X turn'; });
  render();
}
function buildTimer(container, def){
  container.innerHTML = `<div class="card" style="text-align:center"><h4>${escapeHtml(def.title)}</h4>
  <input class="input" id="tmSec" type="number" value="60" style="text-align:center;font-size:20px;margin-bottom:8px" />
  <div id="tmDisp" style="font-size:40px;font-weight:700;color:var(--accent);margin:12px 0">60</div>
  <div class="row" style="justify-content:center"><button class="btn" id="tmStart">Start</button><button class="btn" id="tmStop">Stop</button></div></div>`;
  let left=60, iv=null, running=false;
  const upd=()=>document.getElementById('tmDisp').textContent=left;
  document.getElementById('tmStart').addEventListener('click',()=>{ if(running) return; left=parseInt(document.getElementById('tmSec').value)||60; running=true; upd(); iv=setInterval(()=>{ if(left<=0){ clearInterval(iv); running=false; toast('Time up!'); return;} left--; upd(); },1000); state.timers.push(iv); });
  document.getElementById('tmStop').addEventListener('click',()=>{ running=false; if(iv) clearInterval(iv); });
}
function buildTraceroute(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div class="row"><input class="input" id="trHost" value="8.8.8.8" /><button class="btn" id="trRun">Trace</button></div>
  <div id="trOut" style="margin-top:8px;font-size:12px;background:#000;padding:8px;border-radius:6px"></div></div>`;
  document.getElementById('trRun').addEventListener('click',()=>{ const out=document.getElementById('trOut'); out.innerHTML=''; for(let i=1;i<=6;i++){ const d=document.createElement('div'); d.textContent=i+'  192.168.1.'+i+'  '+(5+i*2)+'ms'; out.appendChild(d);} const d=document.createElement('div'); d.textContent='7  8.8.8.8  24ms'; out.appendChild(d); });
}
function buildTranslator(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <textarea class="input" id="trIn" rows="2" placeholder="Enter text..."></textarea>
  <select class="input" id="trLang" style="margin:8px 0"><option>Spanish</option><option>French</option><option>German</option></select>
  <div id="trOut" style="padding:8px;background:#000;border-radius:6px;font-size:12px;min-height:30px"></div></div>`;
  document.getElementById('trIn').addEventListener('input',()=>{ const v=document.getElementById('trIn').value; document.getElementById('trOut').textContent=v?'['+document.getElementById('trLang').value+'] '+v:'—'; });
}
function buildUuid(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div class="code-box" id="uuOut" style="font-size:12px;letter-spacing:0.05em">—</div>
  <button class="btn" id="uuGen">Generate</button></div>`;
  const gen=()=>document.getElementById('uuOut').textContent=(crypto.randomUUID?crypto.randomUUID():'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const r=Math.random()*16|0;return (c==='x'?r:(r&0x3|0x8)).toString(16);}));
  document.getElementById('uuGen').addEventListener('click',gen); gen();
}
function buildVideo(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <video controls style="width:100%;border-radius:8px;background:#000;min-height:120px" src=""></video>
  <div style="font-size:11px;color:var(--text-muted);margin-top:4px">No source loaded</div></div>`;
}
function buildVpn(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div style="font-size:12px;margin-bottom:8px">Status: <span id="vpnSt" style="color:var(--danger)">Disconnected</span></div>
  <button class="btn" id="vpnBtn">Connect</button></div>`;
  let on=false;
  document.getElementById('vpnBtn').addEventListener('click',function(){ on=!on; document.getElementById('vpnSt').textContent=on?'Connected':'Disconnected'; document.getElementById('vpnSt').style.color=on?'var(--success)':'var(--danger)'; this.textContent=on?'Disconnect':'Connect'; });
}
function buildVulnScan(container, def){
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <button class="btn" id="vsRun">Scan</button>
  <div id="vsOut" style="margin-top:8px;font-size:12px"></div></div>`;
  document.getElementById('vsRun').addEventListener('click',()=>{ document.getElementById('vsOut').innerHTML='Scanning...'; setTimeout(()=>{ document.getElementById('vsOut').innerHTML='Found 0 critical, 2 medium, 1 low<br><span style="color:var(--success)">Scan complete</span>'; },800); });
}
function buildWeather(container, def){
  const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const icons=['SUN','CLD','RAIN','PTCLD','WIND','SNOW','FOG'];
  container.innerHTML = `<div class="card"><h4>${escapeHtml(def.title)}</h4>
  <div style="display:flex;gap:8px;overflow:auto" id="wDays"></div></div>`;
  const el=document.getElementById('wDays'); el.innerHTML=days.map(d=>`<div style="min-width:64px;text-align:center;padding:8px;background:var(--bg-panel);border-radius:8px"><div style="font-size:11px;color:var(--text-muted)">${d}</div><div style="font-size:11px;margin:4px 0;color:var(--accent)">${icons[Math.floor(Math.random()*icons.length)]}</div><div style="font-size:12px">${15+Math.floor(Math.random()*15)}C</div></div>`).join('');
}
function buildWifi(container, def){
  const render=()=>{
    const n=6+Math.floor(Math.random()*5);
    const ssids=['HomeNet','Office_5G','Cafe_WiFi','AndroidAP','Linksys','TP-Link_2G','Xfinity','NETGEAR','iPhone','Guest'];
    const secs=['WPA2','WPA3','WPA2','Open','WPA3'];
    let rows='';
    for(let i=0;i<n;i++){
      const ssid=ssids[Math.floor(Math.random()*ssids.length)]+'_'+i;
      const bssid='AA:BB:CC:'+Math.floor(Math.random()*256).toString(16).padStart(2,'0')+':'+Math.floor(Math.random()*256).toString(16).padStart(2,'0')+':'+Math.floor(Math.random()*256).toString(16).padStart(2,'0');
      const ch=[1,6,11,36,44,149][Math.floor(Math.random()*6)];
      const sig=-(30+Math.floor(Math.random()*60));
      const sec=secs[Math.floor(Math.random()*secs.length)];
      rows+=`<tr><td>${escapeHtml(ssid)}</td><td>${bssid.toUpperCase()}</td><td>${ch}</td><td>${sig} dBm</td><td>${sec}</td></tr>`;
    }
    container.querySelector('#wifiBody').innerHTML=rows;
  };
  container.innerHTML=`
    <div class="card">
      <h4>WiFi Audit</h4>
      <button class="btn" id="wifiScan" style="margin-bottom:8px">Scan</button>
      <table class="table"><thead><tr><th>SSID</th><th>BSSID</th><th>CH</th><th>Signal</th><th>Security</th></tr></thead><tbody id="wifiBody"></tbody></table>
    </div>`;
  container.querySelector('#wifiScan').addEventListener('click',render);
  render();
}
