const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const gm=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const link=(u,t)=>/^https?:\/\//.test(u)?`<a class="btn" target="_blank" rel="noopener" href="${esc(u)}">${t}</a> `:'';
const pics=o=>{const a=(o.img||[]).filter(x=>/^data:image\/jpeg;base64,/.test(x));return a.length?`<div class="pics">${a.map(x=>`<img src="${x}" alt="">`).join('')}</div>`:''};
const card=(h,b)=>`<div class="card"><h3>${h}</h3>${b}</div>`,img=n=>`<img loading="lazy" src="p${n}.jpg" alt="">`;
const D=['12/24','12/25','12/26','12/27','12/28'];
const F={it:{day:'日期',time:'時間',name:'景點／事項',way:'交通方式',stay:'預計停留',home:'住宿',note:'備註',url:'連結'},
ex:{date:'日期',name:'項目',cat:'分類（可自行輸入）',amt:'金額',cur:'幣別',who:'誰付款'},
doc:{name:'項目名稱',note:'備註'},bag:{name:'物品',cat:'分類',who:'負責人',note:'備註'},buy:{cat:'分類',name:'品項',note:'備註'},
food:{name:'名稱',hours:'營業時間',addr:'地址',q:'地圖搜尋字詞',url:'連結',pos:'座標（緯度,經度）',note:'備註'}};
F.shop=F.spot=F.food;F.food={name:'名稱',cat:'分類（正餐／小食／甜點）',hours:'營業時間',addr:'地址',q:'地圖搜尋字詞',url:'連結',pos:'座標（緯度,經度）',note:'備註'};
const OPT={who_bag:['共用','爸爸','媽媽','姐姐','漂亮寶貝','小狗先生'],day:D,cur:['JPY','TWD'],cat_ex:['餐飲','住宿','門票','伴手禮','交通'],cat_buy:['吃','用','喝','避雷','其他'],who:['爸爸','媽媽','姐姐','漂亮寶貝','小狗先生']};
const BCATS=['證件錢財','衣物','盥洗保養','電子用品','藥品','其他'];OPT.cat_bag=BCATS;OPT.cat_food=['正餐','小食','甜點'];
const seed=[];const add=(t,a)=>a.forEach((o,i)=>seed.push({id:t+'-s'+i,t,ts:0,...o}));
const home='Airbnb 金庵';
add('it',`0|1:00–4:00|彰化 → 桃園機場第一航廈（爸爸、媽媽、姐姐）|接送車|
0|2:00–4:00|竹北 → 桃園機場第一航廈（漂亮寶貝、小狗先生）|接送車|
0|4:00|行李托運、安檢||
0|7:00|起飛 虎航 IT210|飛機|
0|10:25|抵達關西機場，領行李、入境（至 12:00）||約 1.5 小時
0|12:00|機場接送至 Airbnb|接送車|約 1 小時
0|13:00|寄放行李||
0|14:00|吃點心、逛街、自由活動||
0|19:00|大牧場 壽喜燒（已訂位 5 人）||
1|8:00|出發去環球影城|見路線連結||https://maps.app.goo.gl/DUKMuNgXnVKjW5Wr7
1|9:00|環球影城（開館 9:00–22:00）||至 19:30|||安裝 USJ APP；禁帶食物、危險物品（含相機腳架），可帶水壺或有蓋寶特瓶水。任天堂奇諾比奧咖啡店：當天準點到店門口掃 QR code 預約；非期間限定的園區餐廳可提早預約
1|21:00|燒肉華道 晚餐||
1|23:00|回住宿休息|見路線連結||https://maps.app.goo.gl/7tmBBZfea2v3RaAS9
2|6:50|搭接送車|接送車|
2|8:00|勝尾寺||約 2 小時|||逛完可搭車下山，有精神可沿旁邊瀑布步道走下來
2|12:00|回市區：累的回住宿休息，不累逛街|車|
2|21:00|居酒屋||
3|9:20|行李直寄機場||
3|11:00|退房、出門逛街||
3|20:00|關西機場車站驗票閘門拿行李||
3|20:10|登機、托運手續||
3|23:10|起飛 捷星 GK57|飛機|
4|1:30|抵達桃園機場第一航廈||
4|2:00|接送車返家|接送車|`.split('\n').map(l=>{const[d,time,name,way,stay,url,,note]=l.split('|');return{day:D[d],time,name,way,stay,url:url||'',note,home:d<3?home:''}}));
const pl=(name,q,hours,addr,note,url)=>({name,q,hours,addr,note,url});
add('food',[pl('大牧場 すきやき・しゃぶしゃぶ','Sukiyaki shabushabu daibokujyo 難波','每日 11:00–23:00','大阪市中央区難波3丁目4-16 ECS第32ビル 5F','12/24 19:00 已訂位；無法到請提前 2 天取消'),
pl('燒肉華道','焼肉 華道 心斎橋筋','每日 12:00–24:00','大阪市中央区心斎橋筋2丁目3-12 2F','12/25 21:00；請核對是否為預訂的分店')]);
add('shop',[pl('Namba LOFT','なんばロフト','每日 11:00–21:00','なんばパークス 5F'),
pl('Seria なんばマルイ','Seria なんばマルイ','11:00–20:00（12/31–1/3 休）','難波3丁目8-9 なんばマルイ 4F'),
pl('Seria なんばCITY南館','Seria なんばCITY南館','11:00–21:00（12/31 休）','難波5丁目1-60 南館 2F'),
pl('DAISO ①','','請開連結確認','','','https://maps.app.goo.gl/29b4vDPHQtx3dEtu8'),
pl('DAISO ②','','請開連結確認','','','https://maps.app.goo.gl/NPVAW4BV4Rn61zqm6')]);
add('spot',[pl('今宮戎神社','今宮戎神社','9:00–17:00','浪速区恵美須西1丁目6-10','','https://maps.app.goo.gl/hcNhBKXz6TXZkNcZ6'),
pl('大阪城（天守閣）','大阪城天守閣','9:00–18:00','中央区大阪城1-1','','https://maps.app.goo.gl/CPBUjBAo2X1vfX1b7'),
pl('勝尾寺','勝尾寺','8:00–17:00（週六至 18:00）','箕面市粟生間谷2914-1','12/26 行程')]);
add('bag',[{name:'護照',cat:'證件錢財'},{name:'手機安裝 USJ APP',cat:'電子用品'},{name:'水壺或有蓋寶特瓶',cat:'其他'}]);
const get=(k,d)=>{try{return JSON.parse(localStorage[k])}catch{return d}};
const OLD='\u4f69\u7b60',mig=o=>{const t=JSON.stringify(o);return t.includes(OLD)?JSON.parse(t.split(OLD).join('漂亮寶貝')):o};
let items=get('items',{});Object.keys(items).forEach(k=>items[k]=mig(items[k]));seed.forEach(s=>items[s.id]||=s);
let tab=0,day=D[0],person='全部',map,busy,again;
const list=t=>Object.values(items).filter(o=>o.t==t&&!o.del);
let idb=null,idbTs={},imgOK=false;
function keep(){const out={};for(const k in items){const o=items[k];out[k]=(idb&&o.img&&o.img.length&&idbTs[o.id]===o.ts)?{...o,img:undefined,nimg:o.img.length}:o}
 try{localStorage.items=JSON.stringify(out)}catch{alert('此裝置無法儲存資料，請刪除一些照片或舊項目')}
 if(idb)setTimeout(flushImg,0)}
function flushImg(){if(!idb)return;const w=Object.values(items).filter(o=>o.img&&o.img.length&&idbTs[o.id]!==o.ts),rm=Object.keys(idbTs).filter(id=>!(items[id]&&items[id].img&&items[id].img.length));if(!w.length&&!rm.length)return;
 try{const tx=idb.transaction('imgs','readwrite'),st=tx.objectStore('imgs');w.forEach(o=>st.put({id:o.id,ts:o.ts,img:o.img}));rm.forEach(id=>st.delete(id));
  tx.oncomplete=()=>{w.forEach(o=>idbTs[o.id]=o.ts);rm.forEach(id=>delete idbTs[id]);keep()}}catch{}}
const imgReady=(async()=>{try{idb=await new Promise(res=>{try{const q=indexedDB.open('osaka',1);q.onupgradeneeded=()=>q.result.createObjectStore('imgs',{keyPath:'id'});q.onsuccess=()=>res(q.result);q.onerror=q.onblocked=()=>res(null)}catch{res(null)}});
 if(idb){const recs=await new Promise((res,rej)=>{const q=idb.transaction('imgs').objectStore('imgs').getAll();q.onsuccess=()=>res(q.result);q.onerror=rej});
  recs.forEach(x=>{const o=items[x.id];if(!o||o.ts!==x.ts)return;if(!(o.img&&o.img.length)&&o.nimg)o.img=x.img;if(o.img&&o.img.length)idbTs[x.id]=x.ts})}}catch{idb=null}
 const miss=Object.values(items).some(o=>o.nimg&&!(o.img&&o.img.length));Object.values(items).forEach(o=>{delete o.nimg});
 if(miss){try{localStorage.srv=0}catch{}}keep()})();
function put(o){o.ts=Date.now();items[o.id]=o;keep();render();sync()}
async function sync(){const url=localStorage.api;if(!url){$('#st').textContent='僅存本機';return}if(!imgOK)return;
 if(busy){again=1;return}busy=1;const sent=get('sent',{}),out=Object.values(items).filter(o=>o.ts&&o.ts>(sent[o.id]||0));
 try{let r;try{const res=await fetch(url,{method:'POST',body:JSON.stringify({key:localStorage.pass||'',since:+localStorage.srv||0,items:out}),signal:AbortSignal.timeout?AbortSignal.timeout(90000):undefined});r=await res.json()}catch(e){throw e&&e.name=='SyntaxError'?'srv':'net'}
  if(r.error=='key')throw'key';if(!r.items)throw'srv';
  let ch;r.items.map(mig).forEach(o=>{if(!items[o.id]||o.ts>items[o.id].ts||(o.ts==items[o.id].ts&&o.img&&o.img.length&&!(items[o.id].img&&items[o.id].img.length))){items[o.id]=o;ch=1}sent[o.id]=Math.max(sent[o.id]||0,o.ts)});
  out.forEach(o=>sent[o.id]=Math.max(sent[o.id]||0,o.ts));
  try{localStorage.sent=JSON.stringify(sent);if(r.now)localStorage.srv=r.now-60000}catch{}keep();$('#st').textContent='✅ 已同步';if(ch&&!$('dialog').open)render()}
 catch(e){$('#st').textContent='⚠️ '+(e=='key'?'通關碼不正確':e=='srv'?'伺服器回應異常，請確認 Code.gs 已部署新版本':'連線失敗，稍後自動重試')}busy=0;if(again){again=0;sync()}}
const pending=()=>{const sent=get('sent',{});return Object.values(items).filter(o=>o.ts&&o.ts>(sent[o.id]||0)).length};
function fullSync(){try{delete localStorage.sent;localStorage.srv=0}catch{}$('#st').textContent='同步中…';sync().then(()=>render())}
function edit(t,id){const o=items[id]||{id:t+Date.now()+Math.random().toString(36).slice(2,6),t,day,date:new Date().toLocaleDateString('sv'),cur:'JPY',...(t=='bag'&&{who:person=='全部'?'共用':person,cat:'其他'}),...(t=='buy'&&{cat:bcat}),...(t=='food'&&{cat:fcat})},d=$('dialog');if(t=='bag'&&!BCATS.includes(o.cat))o.cat='其他';
 d.innerHTML='<form method="dialog">'+Object.entries(F[t]).map(([k,l])=>{const op=OPT[k+'_'+t]||OPT[k],v=esc(o[k]);if(k=='who'&&t=='bag'&&!o.who)o.who='共用';if(k=='cat'&&t=='bag'&&!BCATS.includes(o.cat))o.cat='其他';if(k=='cat'&&t=='food'&&!OPT.cat_food.includes(o.cat))o.cat='正餐';
  if(k=='day'||k=='cur'||(k=='cat'&&(t=='buy'||t=='bag'||t=='food'))||(k=='who'&&t=='bag'))return`${l}<select name="${k}">${op.map(x=>`<option ${x==o[k]?'selected':''}>${x}</option>`).join('')}</select>`;
  if(k=='note')return`${l}<textarea name="note" rows="3">${v}</textarea>`;return`${l}<input name="${k}" value="${v}" ${k=='amt'?'type="number" step="any" required':k=='date'?'type="date"':k=='name'?'required':''} ${op?`list="l${k}"`:''}>${op?`<datalist id="l${k}">${op.map(x=>`<option>${x}`).join('')}</datalist>`:''}`}).join('')+''+(['it','buy','doc','food','shop','spot'].includes(t)?'<div id="ph"></div><input type="file" id="pf" accept="image/*" multiple>':'')+'<button>儲存</button> <button value="x" formnovalidate>取消</button></form>';
 const MAXP=t=='doc'?4:3,PX=t=='doc'?900:600;let imgs=[...(o.img||[])];const ph=()=>{const h=d.querySelector('#ph');if(h)h.innerHTML=imgs.map((s,i)=>`<img src="${s}" style="width:30%" onclick="this.dispatchEvent(new CustomEvent('rm',{bubbles:true,detail:${i}}))">`).join('')+(imgs.length?'<br><small>點照片可移除（最多 ${MAXP} 張）</small>':'')};
 ph();d.onrm=0;d.addEventListener('rm',e=>{imgs.splice(e.detail,1);ph()});
 const pf=d.querySelector('#pf');if(pf)pf.onchange=async()=>{for(const f of pf.files){if(imgs.length>=MAXP){alert('最多 '+MAXP+' 張照片');break}try{const b=await createImageBitmap(f),k=Math.min(1,PX/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=b.width*k;c.height=b.height*k;c.getContext('2d').drawImage(b,0,0,c.width,c.height);imgs.push(c.toDataURL('image/jpeg',t=='doc'?.65:.6))}catch{alert('無法讀取這張照片')}}pf.value='';ph()};
 d.querySelector('form').onsubmit=e=>{if(e.submitter.value!='x')put({...o,...Object.fromEntries(new FormData(e.target)),...(imgs.length||o.img?{img:imgs}:{})})};d.showModal()}
const del=id=>confirm('確定刪除？')&&put({...items[id],del:1,img:[]});
const tog=id=>put({...items[id],done:!items[id].done});
const nl=x=>esc(x).replace(/\r?\n/g,'<br>');
const bar=(l,x)=>`<div class="bar">${l}<span></span>${x}</div>`;
const ib=(o,e)=>`<span class="ibs"><button class="ib" aria-label="編輯" onclick="${e}">✏️</button><button class="ib" aria-label="刪除" onclick="del('${o.id}')">🗑️</button></span>`;
const btns=o=>ib(o,`edit('${o.t}','${o.id}')`);
const addB=t=>`<button onclick="edit('${t}')">＋ 新增</button>`;
const check=o=>`<input type="checkbox" class="cb" aria-label="完成" ${o.done?'checked':''} onchange="tog('${o.id}')">`;
const row=o=>`<div class="card ${o.done?'done':''}"><h3>${check(o)}${esc(o.name)}</h3>${o.hours?'🕒 '+esc(o.hours)+'<br>':''}${[o.addr&&esc(o.addr),o.note&&nl(o.note)].filter(Boolean).join('<br>')}${pics(o)}${bar((o.name?`<button onclick="showOn('${o.id}')">🔎 看地圖</button> `:'')+link(o.url||gm(pq(o)),'📍 開啟'),btns(o))}</div>`;
const todo=o=>{const nc=o.t=='buy'&&o.cat=='避雷';return`<div class="todo ${o.done&&!nc?'done':''}">${nc?'':check(o)}<div class="t"><div class="n">${esc(o.name)}</div>${o.note?`<div class="s">${nl(o.note)}</div>`:''}${pics(o)}</div>${btns(o)}</div>`};
const simple=t=>addB(t)+list(t).map(row).join('');
const FC=['正餐','小食','甜點'];let fcat='正餐';const fcOf=o=>FC.includes(o.cat)?o.cat:'正餐';
const foodTabs=()=>{const a=list('food');return`<div class="days">${FC.map(c=>{const n=a.filter(o=>fcOf(o)==c).length;return`<button class="${c==fcat?'on':''}" onclick="fcat='${c}';render()">${c}${n?' '+n:''}</button>`}).join('')}</div>`};
const PL={food:'餐廳',shop:'店家',spot:'景點'},GQ0='大阪市中央区難波';let gq={};
const pq=o=>/^\s*-?\d+(\.\d+)?\s*,\s*-?\d+(\.\d+)?\s*$/.test(o.pos||'')?o.pos.replace(/\s/g,''):(o.q||(o.addr?((o.name||'')+' '+o.addr).trim():(o.name||'').replace(/[①-⑩]/g,'').trim()+' 大阪'));
const hasQ=o=>!!(o.pos||o.q||o.addr);
const gsrc=(q,z)=>'https://www.google.com/maps?output=embed&hl=zh-TW&q='+encodeURIComponent(q)+(z?'&z='+z:'');
const places=t=>(gKey()&&!gmBad?`<div id="gmslot"></div><p class="bar" style="justify-content:flex-start;gap:12px;margin:4px 0;font-size:13px"><span>🍜 餐廳</span><span>🛍️ 店家</span><span>⛩️ 景點</span></p>`:`<iframe id="gm" title="Google 地圖" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade" src="${gsrc(gq[t]||GQ0)}" style="width:100%;height:300px;border:0;border-radius:22px;background:#eee"></iframe>`)+`${gKey()&&gmBad?`<p><small>⚠️ Google 地圖金鑰無法使用（${gmBad=='auth'?'驗證失敗':'載入失敗'}），暫時改用基本地圖。請到「共編」分頁檢查金鑰設定。</small></p>`:''}<p><button onclick="locate()">📡 我的位置</button> <button onclick="showList('${t}')">📋 ${PL[t]}清單</button> ${addB(t)}<br><small>地圖由 Google 地圖提供，需要網路。${gKey()&&!gmBad?'所有項目的圖釘會自動標在地圖上。':''}點項目的「🔎 看地圖」會在上方定位。營業時間來源 Google 地圖（2026/12/21 查詢），年末年始請再確認。</small></p>`+(t=='food'?foodTabs():'')+(list(t).filter(o=>t!='food'||fcOf(o)==fcat).map(row).join('')||(t=='food'?'<p>這一類還沒有項目，按「＋ 新增」加入。</p>':''));
const pages=[['✈️ 航班住宿',()=>card('去程 12/24（四）','臺灣虎航 IT210　TPE → KIX<br>7:00 起飛，10:25 抵達<br>報到：第 1 航廈')+
card('回程 12/27（日）','Jetstar 捷星 GK57　KIX → TPE<br>23:10 起飛，12/28 1:30 抵達<br>關西第 1 航廈 → 桃園第 1 航廈')+
card('🏠 金庵 KINAN（Airbnb）',img(2)+'<br>大阪市西成区天下茶屋2丁目12-18<br>正面右邊數來第 4 棟，門口鑰匙盒密碼由房東提供<br>'+link('https://www.airbnb.com.tw/rooms/1741050479620896686','Airbnb 頁面')+link(gm('大阪市西成区天下茶屋2丁目12-18'),'📍 地圖'))+
card('🧸 格局','1F：日式房間（臥室1，折疊雙人沙發床墊）、客廳、浴室、洗手間、廁所<br>2F：臥室2（2 張雙人床）、廁所<br>3F：臥室3（2 張雙人床）、臥室2（1 張雙人床）、淋浴間、廁所、洗手間、陽台')],
['📅 行程',()=>`<div class="days">${D.map(d=>`<button class="${d==day?'on':''}" onclick="day='${d}';render()">${d}</button>`).join('')}</div>${addB('it')}`+list('it').filter(o=>o.day==day).sort((a,b)=>parseInt(a.time?.replace(':',''))-parseInt(b.time?.replace(':',''))).map(o=>card(`${esc(o.time)}　${esc(o.name)}`,`🚇 ${esc(o.way||'—')}　⏳ ${esc(o.stay||'—')}<br>🏠 ${esc(o.home||'—')}<br>${o.note?nl(o.note)+'<br>':''}${pics(o)}${bar(link(o.url,'🗺️ 路線'),btns(o))}`)).join('')],
['🚇 交通',()=>card('關西機場 → Airbnb（電車備案）','南海機場線（往難波）→ 天下茶屋站下車 → 東出口（7-Eleven 前）步行約 5–7 分鐘'+img(1))+card('天下茶屋站 → 金庵 步行圖解',img(3))+card('接送車集合點（關西機場 T1 入境大廳）','北出口（T1N）：1F C 號門外<br>南出口（T1S）：1F D 號門外<br>上車前向司機確認預約人姓名與目的地<br>'+img(5))],
['🌤️ 天氣',()=>weatherPage()],
['💰 記帳',()=>acctPage()],
['🧳 行李',()=>{const a=list('bag'),of=o=>o.who||'共用',bc=o=>BCATS.includes(o.cat)?o.cat:'其他',
 chips=['全部','共用',...OPT.who,...new Set(a.map(of).filter(w=>w!='共用'&&!OPT.who.includes(w)))],
 sel=w=>w=='全部'?a:a.filter(o=>of(o)==w),cur=sel(person),dn=cur.filter(o=>o.done).length,pct=cur.length?Math.round(dn/cur.length*100):0;
 return`<div class="bar" style="margin:4px 0"><div><h2 style="margin:0">行李準備</h2></div>${addB('bag')}</div>`+
 `<div class="prog"><div class="bar" style="margin:0;align-items:flex-end"><div><small>打包進度${person=='全部'?'':'・'+esc(person)}</small><div style="font-size:28px"><b>${dn}</b> / ${cur.length}</div></div><div style="font-size:28px">${pct}%</div></div><div class="pbar"><i style="width:${pct}%"></i></div></div>`+
 `<div class="days">${chips.map(w=>{const n=sel(w);return`<button class="${w==person?'on':''}" data-w="${esc(w)}" onclick="person=this.dataset.w;render()">${esc(w)}${n.length?` ${n.filter(o=>o.done).length}/${n.length}`:''}</button>`}).join('')}</div>`+
 (BCATS.map(c=>{const g=cur.filter(o=>bc(o)==c);return g.length?`<div class="card"><h3 class="bar" style="margin:0 0 2px"><span>${c}</span><small>${g.filter(o=>o.done).length}/${g.length}</small></h3>${g.map(todo).join('')}</div>`:''}).join('')||'<p>這裡還沒有物品，按右上角「＋ 新增」開始準備。</p>')}],
['🍜 餐廳',()=>places('food'),'food'],['🛍️ 店家',()=>places('shop'),'shop'],['⛩️ 景點',()=>places('spot'),'spot'],
['🎁 購買清單',()=>buyPage()],
['📄 文件',()=>addB('doc')+(list('doc').map(o=>card(esc(o.name),`${o.note?nl(o.note)+'<br>':''}${pics(o)}${bar('',btns(o))}`)).join('')||'<p>可以放護照、訂位、電子票券等資料，按「＋ 新增」加入名稱、照片和備註。</p>')],
['👫 共編',()=>card('同步設定',`<input id="u" placeholder="Apps Script 網址" value="${esc(localStorage.api)}"><input id="k" placeholder="旅伴通關碼" value="${esc(localStorage.pass)}"><button onclick="localStorage.api=$('#u').value.trim();localStorage.pass=$('#k').value;sync()">儲存並同步</button>`)+card('同步狀態',`目前狀態：${$('#st').textContent||'—'}<br>本機資料 ${Object.values(items).filter(o=>o.ts).length} 筆，尚未上傳 ${pending()} 筆<br>文字資料約 ${(Object.keys(localStorage).reduce((t,k)=>t+k.length+String(localStorage[k]).length,0)/1e6).toFixed(2)} MB（上限約 5 MB）・照片 ${Object.values(items).reduce((t,o)=>t+(o.img||[]).length,0)} 張約 ${(Object.values(items).reduce((t,o)=>t+(o.img||[]).reduce((u,x)=>u+x.length,0),0)/1e6).toFixed(1)} MB${idb?'（存在大容量區，不受 5 MB 限制）':'（⚠️ 此瀏覽器無法使用大容量區，照片仍受 5 MB 限制）'}<br><small>每位旅伴都要填相同的網址與通關碼。新增的項目沒出現在別人手機時，請兩邊都按下面的按鈕。</small><br><button onclick="fullSync()">🔄 重新完整同步</button>`)+card('Google 地圖金鑰',`${gKey()?'✅ 已設定（所有旅伴共用，不用每人輸入）'+(gmBad?'<br>⚠️ 目前金鑰無法使用（'+(gmBad=='auth'?'驗證失敗':'載入失敗')+'）':''):'尚未設定，目前使用基本 Google 地圖。'}<input id="gk" placeholder="貼上 Google 地圖金鑰（AIza 開頭）" autocomplete="off"><button onclick="saveGKey()">儲存金鑰</button>${gKey()?' <button onclick="saveGKey(1)">移除</button>':''}<br><small>設定後，餐廳、店家、景點頁面會改用可標示圖釘的 Google 地圖，自動標出所有項目，旅伴看到的都一樣。儲存後頁面會重新載入。</small>`)]];
// ===== 記帳（拆帳）=====
const PPL=OPT.who,m=n=>'NT$ '+Math.round(n).toLocaleString();
const sh5=a=>Object.fromEntries(a.map((v,i)=>[PPL[i],v]));
add('ex',[
{name:'去程機票（日幣換算台幣）',cat:'飛機',paid:{'姐姐':50861},share:sh5([9336,10327,10327,10568,10303])},
{name:'回程機票（虎航 IT210）',cat:'飛機',paid:{'漂亮寶貝':45295},share:sh5([8549,9399,9399,9399,8549])},
{name:'機場接送（Klook）',cat:'交通',paid:{'漂亮寶貝':9051},share:sh5([1973,1972,1972,1567,1567])},
{name:'環球影城門票（5 張）',cat:'娛樂',paid:{'小狗先生':9913,'漂亮寶貝':2484},share:sh5([2479,2479,2480,2480,2479])},
{name:'環球影城快速通關（5 張）',cat:'娛樂',paid:{'漂亮寶貝':20872},share:sh5([3924,4341,3924,4342,4341])},
{name:'雲霄飛車加購快通',cat:'娛樂',paid:{'漂亮寶貝':3298},share:{'小狗先生':3298}},
{name:'住宿（5 人均分）',cat:'住宿',paid:{'漂亮寶貝':14480},share:sh5([2896,2896,2896,2896,2896])}
].map(o=>({...o,custom:1,cur:'TWD',date:'',amt:Object.values(o.share).reduce((a,b)=>a+b,0),twd:Object.values(o.share).reduce((a,b)=>a+b,0)})));
add('pay',[['爸爸','姐姐',19863],['爸爸','漂亮寶貝',9294],['媽媽','漂亮寶貝',31414],['小狗先生','漂亮寶貝',23520]].map(([from,to,amt])=>({from,to,amt,date:'',note:'原拆帳表，已結清'})));
seed.forEach(s=>items[s.id]||=s);seed.forEach(s=>{const x=items[s.id];if(x&&s.t=='bag'&&!x.cat&&!x.ts)x.cat=s.cat});keep();
const CATS=['食物','娛樂','購物','飛機','交通','住宿','其他'],COL=['#e58f9b','#f2b866','#a9d18e','#7fb7d9','#a58fd6','#7fcdc0','#c9b8ad'],CMAP={餐飲:'食物',機票:'飛機',門票:'娛樂',伴手禮:'購物'};
const catOf=o=>{const c=CMAP[o.cat]||o.cat;return CATS.includes(c)?c:'其他'};
function pie(vals){const tot=CATS.reduce((s,c)=>s+(vals[c]||0),0);if(!tot)return'<p>尚無資料</p>';let a=-Math.PI/2,sv='';
 CATS.forEach((c,i)=>{const v=vals[c]||0;if(!v)return;const f=v/tot;if(f>.9999)sv+=`<circle cx="100" cy="100" r="90" fill="${COL[i]}"/>`;else{const b=a+f*2*Math.PI,P=t=>[100+90*Math.cos(t),100+90*Math.sin(t)],[x1,y1]=P(a),[x2,y2]=P(b);sv+=`<path d="M100 100L${x1} ${y1}A90 90 0 ${f>.5?1:0} 1 ${x2} ${y2}Z" fill="${COL[i]}" stroke="#fffafa" stroke-width="2"/>`;a=b}});
 return`<svg viewBox="0 0 200 200" style="width:70%;max-width:240px;display:block;margin:auto" role="img" aria-label="類別佔比圓餅圖">${sv}</svg>`+CATS.map((c,i)=>vals[c]?`<div><span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${COL[i]}"></span> ${c}　${m(vals[c])}（${(vals[c]/tot*100).toFixed(1)}%）</div>`:'').join('')}
const eq=(t,a)=>{const b=Math.floor(t/a.length),r=t-b*a.length;return Object.fromEntries(a.map((p,i)=>[p,b+(i<r?1:0)]))};
const twd=o=>+(o.twd??(o.cur=='TWD'?o.amt:0))||0;
const paidOf=o=>o.paid||(PPL.includes(o.who)?{[o.who]:twd(o)}:{}),shareOf=o=>o.share||eq(twd(o),PPL);
function calc(){const P={};PPL.forEach(p=>P[p]={paid:0,share:0,out:0,inn:0});
 list('ex').forEach(o=>{const a=paidOf(o),b=shareOf(o);for(const k in a)if(P[k])P[k].paid+=a[k];for(const k in b)if(P[k])P[k].share+=b[k]});
 list('pay').forEach(o=>{if(P[o.from])P[o.from].out+=+o.amt;if(P[o.to])P[o.to].inn+=+o.amt});
 for(const k in P)P[k].bal=Math.round(P[k].paid-P[k].share+P[k].out-P[k].inn);return P}
function plan(P){const dr=[],cr=[];for(const k in P){const b=P[k].bal;if(b<0)dr.push([k,-b]);else if(b>0)cr.push([k,b])}
 dr.sort((a,b)=>b[1]-a[1]);cr.sort((a,b)=>b[1]-a[1]);const out=[];
 while(dr.length&&cr.length){const t=Math.min(dr[0][1],cr[0][1]);out.push([dr[0][0],cr[0][0],t]);dr[0][1]-=t;cr[0][1]-=t;if(dr[0][1]<=0)dr.shift();if(cr[0][1]<=0)cr.shift()}return out}
const stat=b=>b==0?'✅ 已結清':b>0?`應收 ${m(b)}`:`應付 ${m(-b)}`;
const mp=o=>Object.entries(o).filter(([,v])=>v).map(([k,v])=>`${esc(k)} ${Math.round(v).toLocaleString()}`).join('・');
const exBtns=o=>ib(o,`editEx('${o.id}')`);
const payBtns=o=>ib(o,`editPay('${o.id}')`);
const nid=t=>t+Date.now()+Math.random().toString(36).slice(2,6),today=()=>new Date().toLocaleDateString('sv');
const sel=(n,a,v)=>`<select name="${n}">${a.map(x=>`<option ${x==v?'selected':''}>${esc(x)}</option>`).join('')}</select>`;
function editEx(id){const o=items[id]||{id:nid('ex'),t:'ex',date:today(),cur:'JPY',rate:localStorage.rate||'',cat:'',name:'',amt:''},d=$('dialog'),pk=Object.keys(paidOf(o));
 const picked=o.share?Object.keys(o.share):PPL;
 d.innerHTML=`<form method="dialog">日期<input name="date" type="date" value="${esc(o.date)}">項目<input name="name" required value="${esc(o.name)}">分類${sel('cat',CATS,catOf(o))}`+
 (o.custom?`<p><small>這筆是原拆帳表的資料（付款人 ${mp(paidOf(o))}；分攤 ${mp(o.share)}），金額與分攤不可在此修改，如需調整請刪除後重新新增。</small></p>`:
 `金額<input name="amt" type="number" step="any" required value="${esc(o.amt)}">幣別${sel('cur',['JPY','TWD'],o.cur)}匯率（日幣才需填：1 日幣 ＝ 幾台幣）<input name="rate" type="number" step="any" value="${esc(o.rate)}">誰付款${sel('payer',PPL,pk[0])}<div>分攤對象（平均分攤）<br>${PPL.map(p=>`<label><input type="checkbox" name="sp" value="${p}" style="width:auto" ${picked.includes(p)?'checked':''}> ${p}</label> `).join('')}</div>`)+
 `<br><button>儲存</button> <button value="x" formnovalidate>取消</button></form>`;
 d.querySelector('form').onsubmit=e=>{if(e.submitter.value=='x')return;const f=Object.fromEntries(new FormData(e.target));
  if(o.custom){put({...o,date:f.date,name:f.name,cat:f.cat});return}
  const sp=[...e.target.querySelectorAll('[name=sp]:checked')].map(x=>x.value),rate=f.cur=='TWD'?1:+f.rate;
  if(!sp.length||!(rate>0)){e.preventDefault();alert(!sp.length?'請至少勾選一位分攤對象':'請填匯率');return}
  if(f.cur=='JPY')localStorage.rate=f.rate;const t=Math.round(+f.amt*rate);
  put({...o,date:f.date,name:f.name,cat:f.cat,amt:+f.amt,cur:f.cur,rate:f.rate,twd:t,paid:{[f.payer]:t},share:eq(t,sp)})};d.showModal()}
function editPay(id,pre){const o=items[id]||{id:nid('pay'),t:'pay',date:today(),from:PPL[0],to:PPL[3],amt:'',note:'',...pre},d=$('dialog');
 d.innerHTML=`<form method="dialog">日期<input name="date" type="date" value="${esc(o.date)}">誰轉帳${sel('from',PPL,o.from)}轉給誰${sel('to',PPL,o.to)}金額（NT$）<input name="amt" type="number" step="1" required value="${esc(o.amt)}">備註<input name="note" value="${esc(o.note)}"><button>儲存</button> <button value="x" formnovalidate>取消</button></form>`;
 d.querySelector('form').onsubmit=e=>{if(e.submitter.value=='x')return;const f=Object.fromEntries(new FormData(e.target));
  if(f.from==f.to){e.preventDefault();alert('轉帳人和收款人不能是同一人');return}put({...o,...f,amt:Math.round(+f.amt)})};d.showModal()}
const settle=(a,b,n)=>confirm(`記錄「${a} 已轉 ${m(n)} 給 ${b}」？`)&&put({id:nid('pay'),t:'pay',from:a,to:b,amt:n,date:today(),note:''});
let acc='總覽';
function acctPage(){const P=calc(),ex=list('ex').sort((x,y)=>(y.date||'').localeCompare(x.date||'')),total=ex.reduce((s,o)=>s+twd(o),0),pl=plan(P),done=!pl.length;
 const tabs=`<div class="days">${['總覽',...PPL].map(w=>`<button class="${w==acc?'on':''}" data-w="${w}" onclick="acc=this.dataset.w;render()">${w}</button>`).join('')}</div>`;
 const noJPY=ex.filter(o=>o.cur=='JPY'&&!o.twd).length?card('⚠️ 有舊資料沒填匯率','部分日幣花費沒有換算成台幣，未計入拆帳，請編輯補上匯率。'):'';
 if(acc=='總覽')return tabs+noJPY+card('總花費',`<b>${m(total)}</b>（${ex.length} 筆，約 ${m(total/PPL.length)} / 人）<br>${done?'✅ 目前全部已結清':'⏳ 還有未結清款項'}`)+
 card('類別佔比',pie(ex.reduce((s,o)=>(s[catOf(o)]=(s[catOf(o)]||0)+twd(o),s),{})))+card('每人狀況',`<table style="width:100%;border-collapse:collapse;font-size:14px"><tr><th align=left>人<th align=right>墊付<th align=right>應負擔<th align=right>狀態</tr>${PPL.map(p=>`<tr style="border-top:1px dashed #e3bfc4"><td>${p}<td align=right>${Math.round(P[p].paid).toLocaleString()}<td align=right>${Math.round(P[p].share).toLocaleString()}<td align=right>${stat(P[p].bal)}</tr>`).join('')}</table>`)+
 card('待轉帳（已扣除還款紀錄）',done?'沒有待轉帳款項 🎉':pl.map(([a,b,n])=>`<div>${a} → ${b}：<b>${m(n)}</b> <button data-a="${a}" data-b="${b}" data-n="${n}" onclick="settle(this.dataset.a,this.dataset.b,+this.dataset.n)">已轉帳</button></div>`).join(''))+
 `<button onclick="editEx()">＋ 新增花費</button> <button onclick="editPay()">＋ 記錄還款</button>`+
 `<h3>花費明細</h3>`+(ex.map(o=>card(`${esc(o.name)}　${m(twd(o))}`,`${o.date?esc(o.date)+'・':''}${catOf(o)}${o.cur=='JPY'?`・¥${esc(o.amt)}`:''}<br>付款：${mp(paidOf(o))}<br>分攤：${mp(shareOf(o))}${bar('',exBtns(o))}`)).join('')||'尚無資料')+
 `<h3>還款紀錄</h3>`+(list('pay').map(o=>card(`${esc(o.from)} → ${esc(o.to)}　${m(o.amt)}`,`${o.date?esc(o.date)+'・':''}${esc(o.note)}${bar('',payBtns(o))}`)).join('')||'尚無紀錄');
 const p=acc,q=P[p],mine=ex.filter(o=>shareOf(o)[p]),cats={};mine.forEach(o=>cats[catOf(o)]=(cats[catOf(o)]||0)+shareOf(o)[p]);
 return tabs+card(`${p} 目前花費`,`<b style="font-size:22px">${m(q.share)}</b><br>實際墊付：${m(q.paid)}<br>${stat(q.bal)}`+'')+card('類別佔比',pie(cats))+
 (q.bal?card('待處理',plan(P).filter(([a,b])=>a==p||b==p).map(([a,b,n])=>`${a} → ${b}：<b>${m(n)}</b>`).join('<br>')):'')+
 `<button onclick="editEx()">＋ 新增花費</button>`+`<h3>${p} 的花費明細</h3>`+(mine.map(o=>card(`${esc(o.name)}　${m(shareOf(o)[p])}`,`${o.date?esc(o.date)+'・':''}${catOf(o)}・全額 ${m(twd(o))}・付款：${mp(paidOf(o))}`)).join('')||'沒有花費')+
 `<h3>${p} 的轉帳紀錄</h3>`+(list('pay').filter(o=>o.from==p||o.to==p).map(o=>card(`${esc(o.from)} → ${esc(o.to)}　${m(o.amt)}`,`${o.date?esc(o.date)+'・':''}${esc(o.note)}`)).join('')||'尚無紀錄')}
// ===== 購買清單 =====
const BC=['吃','用','喝','避雷','其他'];let bcat='吃';
const inB=(o,c)=>c=='其他'?!['吃','用','喝','避雷'].includes(o.cat):o.cat==c;
function buyPage(){const a=list('buy');return `<div class="days">${BC.map(c=>{const n=a.filter(o=>inB(o,c));return`<button class="${c==bcat?'on':''}" onclick="bcat='${c}';render()">${c}${n.length?(c=='避雷'?` ${n.length}`:` ${n.filter(o=>o.done).length}/${n.length}`):''}</button>`}).join('')}</div>`+addB('buy')+((g=>g.length?`<div class="card">${g.map(todo).join('')}</div>`:'<p>這一類尚無品項</p>')(a.filter(o=>inB(o,bcat))))}

// ===== 天氣 =====
const WL=[['大阪市區・難波',34.6668,135.5020],['環球影城',34.6654,135.4323],['勝尾寺',34.8658,135.4911],['大阪城',34.6873,135.5259],['關西機場',34.4347,135.2440]];
const TD=['2026-12-24','2026-12-25','2026-12-26','2026-12-27','2026-12-28'],WD='日一二三四五六';
const WC=c=>c==0?['☀️','晴']:c<=1?['🌤️','大致晴朗']:c==2?['⛅','局部多雲']:c==3?['☁️','陰']:c<=48?['🌫️','霧']:c<=57?['🌦️','毛毛雨']:c<=67?['🌧️','下雨']:c<=77?['❄️','下雪']:c<=82?['🌦️','陣雨']:c<=86?['🌨️','陣雪']:['⛈️','雷雨'];
let WX=get('wx',{}),wloc=0,wbusy={};
const isWx=()=>pages[tab][0].includes('天氣');
async function loadW(i){if(wbusy[i])return;wbusy[i]=1;const[,la,lo]=WL[i];
 try{const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${la}&longitude=${lo}&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum,wind_speed_10m_max&forecast_days=16&timezone=Asia%2FTokyo`);
  if(!r.ok)throw 0;const d=await r.json();if(!d.current||!d.daily)throw 0;WX[i]={t:Date.now(),d};try{localStorage.wx=JSON.stringify(WX)}catch{}}
 catch{if(WX[i]?.d){WX[i].stale=1;WX[i].fail=Date.now()}else WX[i]={err:1,fail:Date.now()}}
 wbusy[i]=0;if(isWx()&&wloc==i&&!$('dialog').open)render()}
function refreshW(){const w=WX[wloc];if(w?.d){w.t=0;w.fail=0}else delete WX[wloc];loadW(wloc);render()}
const wtip=(hi,lo,pp,wind)=>[pp>=50?'☂️ 降雨機率高，記得帶傘':'',hi<10?'🧥 偏冷，建議厚外套＋圍巾手套':hi<15?'🧣 有點涼，洋蔥式穿搭':'',lo<=3?'🥶 早晚低溫，注意保暖':'',wind>=35?'💨 風大，注意防風':''].filter(Boolean).join('　');
function weatherPage(){const w=WX[wloc],need=!w||(!w.err&&Date.now()-w.t>600000&&Date.now()-(w.fail||0)>60000);if(need)loadW(wloc);
 const L=WL[wloc][0],tabs=`<div class="days">${WL.map((l,i)=>`<button class="${i==wloc?'on':''}" onclick="wloc=${i};render()">📍 ${l[0]}</button>`).join('')}</div>`,
 head=`<div class="bar" style="margin:4px 0 0"><div><small style="letter-spacing:2px">TRIP WEATHER</small><h2 style="margin:0">旅途天氣</h2><small>行程地點的即時天氣與旅遊日期預報</small></div><button onclick="refreshW()">🔄 更新</button></div>`;
 if(!w?.d)return head+tabs+card('📍 '+L,w?.err?'無法取得天氣資料，請確認網路後按右上角「更新」。':'正在取得天氣資料…');
 const d=w.d,c=d.current,[e,t]=WC(c.weather_code),n=Math.round;
 const now=`<div class="wxc"><div style="display:flex;justify-content:space-between;align-items:center"><div><div>📍 ${L}</div><b>目前天氣</b><div style="font-size:46px;line-height:1.1">${n(c.temperature_2m)}°C</div><div>${t}・體感 ${n(c.apparent_temperature)}°C</div></div><div style="font-size:64px">${e}</div></div><small>濕度 ${c.relative_humidity_2m}%・風速 ${n(c.wind_speed_10m)} km/h・降水 ${c.precipitation} mm</small></div>`;
 const info=`<p><small>資料時間（日本）${esc(String(c.time).replace('T',' '))}・最後更新 ${new Date(w.t||Date.now()).toLocaleTimeString('zh-TW',{hour:'2-digit',minute:'2-digit'})}${w.stale?'・⚠️ 目前離線，顯示上次資料':'・開啟時每 10 分鐘自動更新'}</small></p>`;
 const days=TD.map(dt=>{const i=d.daily.time.indexOf(dt),md=dt.slice(5).replace('-','/')+'（'+WD[new Date(dt+'T00:00').getDay()]+'）';
  if(i<0)return card(md,'尚無該日預報');const [ee,tt]=WC(d.daily.weather_code[i]),hi=n(d.daily.temperature_2m_max[i]),lo=n(d.daily.temperature_2m_min[i]),pp=d.daily.precipitation_probability_max[i]??0,wd=n(d.daily.wind_speed_10m_max[i]);
  return `<div class="card"><div class="bar" style="margin:0"><div><h3 style="margin:0">${md}</h3>${tt}・${lo}° ~ ${hi}°C<br>🌂 降雨機率 ${pp}%・降水 ${d.daily.precipitation_sum[i]} mm・最大風速 ${wd} km/h</div><div style="font-size:44px">${ee}</div></div>${wtip(hi,lo,pp,wd)?`<div style="margin-top:6px;font-size:14px">${wtip(hi,lo,pp,wd)}</div>`:''}</div>`}).join('');
 return head+tabs+now+info+'<h3>旅行日期預報</h3><small>2026 年 12 月 24–28 日・日本時間</small>'+days+'<p><small>天氣資料：<a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo.com</a>。預報可能變動，出發前請再確認。</small></p>'}

function render(){map?.remove();map=null;$('nav').innerHTML=pages.map((p,i)=>`<button class="${i==tab?'on':''}" onclick="tab=${i};render();scrollTo(0,0)">${p[0]}</button>`).join('');
 $('main').innerHTML=pages[tab][1]()}
// ===== Google 地圖（金鑰模式）=====
const gKey=()=>{const o=items['cfg-gkey'];return o&&!o.del&&/^AIza[\w-]{20,}$/.test(o.key||'')?o.key:''};
let gmDiv=null,gmP=null,gmBad='',gmap=null,gmLib=null,gmMk={},gmSig='',gmMe=null,gmInfo=null,gmBusy=false,gmPlacesBad=false;
const GCOL={food:['#e58f9b','🍜'],shop:['#6fa8dc','🛍️'],spot:['#6aa56d','⛩️']};
function gmLoad(key){return gmP||(gmP=new Promise((res,rej)=>{window.__gmcb=res;window.gm_authFailure=()=>{gmBad='auth';render()};
 const s=document.createElement('script');s.src='https://maps.googleapis.com/maps/api/js?key='+encodeURIComponent(key)+'&v=weekly&language=zh-TW&region=JP&loading=async&callback=__gmcb';s.async=true;s.onerror=()=>{gmBad='load';rej(new Error('load'));render()};document.head.appendChild(s)}))}
async function gmAttach(){const slot=$('#gmslot'),key=gKey();if(!slot||!key||gmBad)return;
 if(!gmDiv){gmDiv=document.createElement('div');gmDiv.style.cssText='height:300px;border-radius:22px;overflow:hidden;background:#eee;border:2px solid #d9a7ae';gmDiv.textContent='Google 地圖載入中…'}
 slot.appendChild(gmDiv);
 try{await gmLoad(key);if(!gmap){const M=await google.maps.importLibrary('maps');gmLib={M,Info:M.InfoWindow,Mk:M.Marker||google.maps.Marker};
   if(!gmLib.Mk){const m2=await google.maps.importLibrary('marker');gmLib.Mk=m2.Marker||google.maps.Marker}
   gmLib.Bounds=(await google.maps.importLibrary('core')).LatLngBounds||google.maps.LatLngBounds;
   gmDiv.textContent='';gmap=new M.Map(gmDiv,{center:{lat:34.6668,lng:135.502},zoom:12,mapTypeControl:false,streetViewControl:false,fullscreenControl:true});gmInfo=new gmLib.Info()}
  else if(google.maps.event)google.maps.event.trigger(gmap,'resize');
  gmSync()}catch(e){if(!gmBad){gmBad='load';render()}}}
const gmQuery=o=>o.addr?(/大阪|大坂/.test(o.addr)?o.addr:o.addr+' 大阪府'):pq(o);
const gmLL=l=>l&&[typeof l.lat=='function'?l.lat():l.lat,typeof l.lng=='function'?l.lng():l.lng];
async function gmFind(q,byAddr){try{if(!byAddr&&!gmPlacesBad){try{const{Place}=await google.maps.importLibrary('places');const r=await Place.searchByText({textQuery:q,fields:['location'],maxResultCount:1,language:'zh-TW',region:'jp',locationBias:{center:{lat:34.67,lng:135.5},radius:30000}});if(r.places&&r.places[0]&&r.places[0].location)return gmLL(r.places[0].location)}catch{gmPlacesBad=true}}
 const{Geocoder}=await google.maps.importLibrary('geocoding');const r=await new Geocoder().geocode({address:q,region:'JP',language:'zh-TW'});return r.results&&r.results[0]?gmLL(r.results[0].geometry.location):null}catch{return null}}
function gmPos(o){if(/^\s*-?\d+(\.\d+)?\s*,\s*-?\d+(\.\d+)?\s*$/.test(o.pos||''))return o.pos.split(',').map(Number);if(o.gpos&&o.gq==gmQuery(o))return o.gpos.split(',').map(Number);return null}
async function gmSync(){if(!gmap||gmBusy)return;const all=['food','shop','spot'].flatMap(t=>list(t)),sig=JSON.stringify(all.map(o=>[o.id,o.t,o.name,o.pos,o.gpos,o.gq,o.addr,o.q]));if(sig==gmSig)return;gmSig=sig;gmBusy=true;
 try{const ids=new Set(all.map(o=>o.id));for(const k in gmMk)if(!ids.has(k)){gmMk[k].setMap(null);delete gmMk[k]}
  for(const o of all){let p=gmPos(o);if(!p){const q=gmQuery(o),ll=await gmFind(q,!!o.addr);if(!ll)continue;p=ll;const c={...(items[o.id]||o),gpos:ll[0]+','+ll[1],gq:q,ts:Date.now()};items[o.id]=c;keep();sync()}
   const [col,em]=GCOL[o.t],pos={lat:p[0],lng:p[1]};let m=gmMk[o.id];
   if(!m){m=gmMk[o.id]=new gmLib.Mk({map:gmap,position:pos,title:o.name,icon:{path:0,scale:13,fillColor:col,fillOpacity:1,strokeColor:'#fff',strokeWeight:2},label:{text:em,fontSize:'13px'}});m.addListener('click',()=>gmOpen(o.id))}else m.setPosition(pos);m._o=o.name}
  const ks=Object.keys(gmMk);if(ks.length&&!gmFit){gmFit=1;const b=new gmLib.Bounds();ks.forEach(k=>b.extend(gmMk[k].getPosition()));ks.length==1?(gmap.setCenter(gmMk[ks[0]].getPosition()),gmap.setZoom(15)):gmap.fitBounds(b,40)}}
 finally{gmBusy=false;const all2=['food','shop','spot'].flatMap(t=>list(t));if(JSON.stringify(all2.map(o=>[o.id,o.t,o.name,o.pos,o.gpos,o.gq,o.addr,o.q]))!=gmSig)gmSync()}}
let gmFit=0;
function gmOpen(id){const o=items[id],m=gmMk[id];if(!o||!m||!gmap)return false;gmInfo.setContent(`<div style="font-size:14px"><b>${esc(o.name)}</b>${o.addr?'<br>'+esc(o.addr):''}${o.hours?'<br>🕒 '+esc(o.hours):''}<br><a target="_blank" rel="noopener" href="${esc(o.url||gm(pq(o)))}">在 Google 地圖開啟</a></div>`);gmInfo.open({map:gmap,anchor:m});gmap.panTo(m.getPosition());if((gmap.getZoom()||0)<15)gmap.setZoom(15);return true}
function saveGKey(rm){const v=($('#gk')||{}).value?.trim()||'';if(rm){put({id:'cfg-gkey',t:'cfg',key:'',del:1});setTimeout(()=>location.reload(),600);return}
 if(!/^AIza[\w-]{20,}$/.test(v)){alert('金鑰格式不正確，應該是以 AIza 開頭的一長串文字');return}
 put({id:'cfg-gkey',t:'cfg',key:v});setTimeout(()=>location.reload(),600)}

function showOn(id){const o=items[id];if(!o)return;if(gmap&&$('#gmslot')){if(gmOpen(id)){scrollTo({top:0,behavior:'smooth'});return}alert('這個項目還沒找到位置，可編輯後在「座標」欄填入（緯度,經度）');return}gq[o.t]=pq(o);const f=$('#gm');if(f)f.src=gsrc(gq[o.t]);scrollTo({top:0,behavior:'smooth'})}
function locate(){const t=pages[tab][2];if(!navigator.geolocation){alert('此裝置不支援定位');return}
 navigator.geolocation.getCurrentPosition(x=>{if(gmap&&$('#gmslot')){const c={lat:x.coords.latitude,lng:x.coords.longitude};gmMe?gmMe.setPosition(c):gmMe=new gmLib.Mk({map:gmap,position:c,title:'我的位置',icon:{path:0,scale:8,fillColor:'#2b6cb0',fillOpacity:1,strokeColor:'#fff',strokeWeight:3}});gmap.panTo(c);gmap.setZoom(16);scrollTo({top:0,behavior:'smooth'});return}const q=x.coords.latitude+','+x.coords.longitude;gq[t]=q;const f=$('#gm');if(f)f.src=gsrc(q,16);scrollTo({top:0,behavior:'smooth'})},()=>alert('無法取得位置，請允許定位權限'),{enableHighAccuracy:true,timeout:15000})}
function showList(t){const a=list(t),d=$('dialog'),n=PL[t],route='https://www.google.com/maps/dir/'+a.filter(hasQ).slice(0,10).map(o=>encodeURIComponent(pq(o))).join('/');
 d.innerHTML=`<form method="dialog"><h3 style="margin:0 0 4px">📋 ${n}清單</h3><small>共 ${a.length} 筆，所有旅伴共用；新增或刪除項目後，這份清單會自動更新。</small><div style="max-height:42vh;overflow:auto;margin:8px 0">${a.map((o,i)=>`<div class="bar" style="border-top:1px dashed #ecd0d4;padding:6px 0"><span>${i+1}. ${esc(o.name)}${o.t=='food'?` <small>［${fcOf(o)}］</small>`:''}${o.addr?`<br><small>${esc(o.addr)}</small>`:''}</span><span style="white-space:nowrap">${link(o.url||gm(pq(o)),'📍')}</span></div>`).join('')||'還沒有項目'}</div>${a.some(hasQ)?link(route,'🗺️ 在 Google 地圖看全部（最多 10 個）'):''}<button type="button" onclick="exportCsv('${t}')">⬇️ 匯出 CSV</button><p><small>點 📍 會開啟 Google 地圖，按「儲存」就能加進你自己的 Google 地圖清單。匯出的 CSV 可匯入 Google My Maps（mymaps.google.com → 建立新地圖 → 匯入），分享給旅伴就是一張共用地圖；之後新增的項目需要再匯出一次。Google 沒有開放程式自動寫入「已儲存清單」，所以這個步驟無法自動完成。</small></p><button>關閉</button></form>`;d.showModal()}
function exportCsv(t){const q=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"',a=list(t),rows=[['名稱','地址','營業時間','備註','連結'].concat(t=='food'?['分類']:[]),...a.map(o=>[o.name,o.addr||o.q||o.name,o.hours,o.note,o.url||gm(pq(o))].concat(t=='food'?[fcOf(o)]:[]))],
 u=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.map(q).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'})),x=document.createElement('a');x.href=u;x.download=PL[t]+'清單.csv';document.body.appendChild(x);x.click();x.remove();setTimeout(()=>URL.revokeObjectURL(u),5000)}
render();Promise.race([imgReady,new Promise(r=>setTimeout(r,4000))]).then(()=>{imgOK=true;render();sync()});setInterval(()=>{if(!document.hidden)sync()},30000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');

// ===== 樣式、放大檢視、天氣自動更新 =====
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:`
.bar{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:6px}.bar>span:empty{flex:1}
.ibs{white-space:nowrap;flex:none}.ib{border:0;background:transparent;font-size:18px;padding:4px 7px;border-radius:12px;line-height:1}
.cb{-webkit-appearance:none;appearance:none;width:26px;height:26px;min-width:26px;margin:0 8px 0 0;padding:0;border:2px solid #c98f98;border-radius:9px;background:#fff;display:inline-grid;place-content:center;vertical-align:middle;flex:none}
.cb:checked{background:#c98f98}.cb:checked::after{content:'✓';color:#fff;font-size:16px;line-height:1}
.todo{display:flex;align-items:center;gap:6px;padding:8px 0;border-top:1px dashed #ecd0d4}.todo:first-of-type{border-top:0}
.todo .cb{margin:0 4px 0 0}.todo .t{flex:1;min-width:0}.todo .n{font-size:16px}.todo .s{font-size:13px;opacity:.7}.todo.done .n{text-decoration:line-through;opacity:.5}
.prog{background:linear-gradient(135deg,#f9dfe2,#f3cdd3);border-radius:22px;padding:14px 16px;margin:10px 0}.pbar{height:10px;border-radius:6px;background:#fff9;margin-top:10px;overflow:hidden}.pbar i{display:block;height:100%;background:#c98f98;border-radius:6px;transition:width .3s}
.wxc{background:linear-gradient(135deg,#d9ecf8,#fde6e9);border-radius:22px;padding:16px;margin:10px 0}
main img{cursor:zoom-in}#map img{cursor:auto}
.lb{position:fixed;inset:0;z-index:99999;background:rgba(40,20,26,.94);display:flex;flex-direction:column}
.lbx{position:absolute;top:calc(10px + env(safe-area-inset-top));right:12px;z-index:2;width:42px;height:42px;border-radius:50%;border:0;background:#fffd;font-size:18px;padding:0}
.lbs{flex:1;min-height:0;overflow:auto;display:flex;touch-action:pan-x pan-y pinch-zoom}.lbs img{margin:auto;max-width:100%;max-height:100%;border-radius:0;cursor:zoom-in}
.lb.z .lbs img{max-width:none;max-height:none;width:220%;cursor:zoom-out}.lbh{text-align:center;color:#fff9;font-size:12px;padding:6px}
`}));
document.addEventListener('click',e=>{const i=e.target.closest&&e.target.closest('main img');if(!i||i.closest('#map'))return;
 const v=document.createElement('div');v.className='lb';v.innerHTML='<button class="lbx" aria-label="關閉">✕</button><div class="lbs"><img alt=""></div><div class="lbh">點圖片放大／縮小・點空白處或 ✕ 關閉</div>';v.querySelector('img').src=i.src;
 const kd=ev=>{if(ev.key=='Escape')close()},close=()=>{v.remove();document.removeEventListener('keydown',kd)};document.addEventListener('keydown',kd);
 v.onclick=ev=>{if(ev.target.closest('.lbs img'))v.classList.toggle('z');else close()};document.body.appendChild(v)});
setInterval(()=>{if(!document.hidden&&isWx()&&!$('dialog').open){const w=WX[wloc];if(w?.d)w.t=0;else if(w?.err)delete WX[wloc];render()}},600000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&isWx()&&!$('dialog').open)render()});

const pcss=document.createElement('style');pcss.textContent='.pics{display:flex;gap:6px;margin:6px 0}.pics img{flex:none;max-width:none;width:31%;height:auto;margin:0}';document.head.appendChild(pcss);
function fixPics(){document.querySelectorAll('main .pics').forEach(c=>{const im=[...c.querySelectorAll('img')],gap=6;
 const go=()=>{const cw=c.clientWidth;if(!cw)return;const d=im.map(i=>[i.naturalWidth||1,i.naturalHeight||1]);let H=Math.min(280,Math.max(...d.map(([w,h])=>cw*.31*h/w)));
  const rw=d.reduce((t,[w,h])=>t+w/h,0),avail=cw-gap*(im.length-1);if(H*rw>avail)H=avail/rw;im.forEach(i=>{i.style.height=H+'px';i.style.width='auto'})};
 Promise.all(im.map(i=>i.decode?i.decode().catch(()=>0):0)).then(go)})}
{const r0=render;render=function(){r0();fixPics();gmAttach()}}
addEventListener('resize',fixPics);fixPics();
