const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const gm=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const link=(u,t)=>/^https?:\/\//.test(u)?`<a class="btn" target="_blank" rel="noopener" href="${esc(u)}">${t}</a> `:'';
const pics=o=>(o.img||[]).filter(s=>/^data:image\/jpeg;base64,/.test(s)).map(s=>`<img src="${s}" style="width:31%;margin:1%">`).join('');
const card=(h,b)=>`<div class="card"><h3>${h}</h3>${b}</div>`,img=n=>`<img loading="lazy" src="p${n}.jpg" alt="">`;
const D=['12/24','12/25','12/26','12/27','12/28'];
const F={it:{day:'日期',time:'時間',name:'景點／事項',way:'交通方式',stay:'預計停留',home:'住宿',note:'備註',url:'連結'},
ex:{date:'日期',name:'項目',cat:'分類（可自行輸入）',amt:'金額',cur:'幣別',who:'誰付款'},
bag:{name:'物品',who:'負責人',note:'備註'},buy:{cat:'分類',name:'品項',note:'備註'},
food:{name:'名稱',hours:'營業時間',addr:'地址',q:'地圖搜尋字詞',url:'連結',pos:'座標（緯度,經度）',note:'備註'}};
F.shop=F.spot=F.food;
const OPT={who_bag:['共用','爸爸','媽媽','姐姐','佩筠','小狗先生'],day:D,cur:['JPY','TWD'],cat_ex:['餐飲','住宿','門票','伴手禮','交通'],cat_buy:['吃','用','喝','其他'],who:['爸爸','媽媽','姐姐','佩筠','小狗先生']};
const seed=[];const add=(t,a)=>a.forEach((o,i)=>seed.push({id:t+'-s'+i,t,ts:0,...o}));
const home='Airbnb 金庵';
add('it',`0|1:00–4:00|彰化 → 桃園機場第一航廈（爸爸、媽媽、姐姐）|接送車|
0|2:00–4:00|竹北 → 桃園機場第一航廈（佩筠、小狗先生）|接送車|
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
add('bag',[{name:'護照'},{name:'手機安裝 USJ APP'},{name:'水壺或有蓋寶特瓶'}]);
const get=(k,d)=>{try{return JSON.parse(localStorage[k])}catch{return d}};
let items=get('items',{});seed.forEach(s=>items[s.id]||=s);
let tab=0,day=D[0],person='共用',map,busy,again;
const list=t=>Object.values(items).filter(o=>o.t==t&&!o.del);
const keep=()=>{try{localStorage.items=JSON.stringify(items)}catch{alert('此裝置無法儲存資料')}};
function put(o){o.ts=Date.now();items[o.id]=o;keep();render();sync()}
async function sync(){const url=localStorage.api;if(!url){$('#st').textContent='僅存本機';return}
 if(busy){again=1;return}busy=1;const last=+localStorage.last||0,t0=Date.now();
 try{const r=await(await fetch(url,{method:'POST',body:JSON.stringify({key:localStorage.pass||'',since:last,items:Object.values(items).filter(o=>o.ts>last)})})).json();
  if(!r.items)throw 0;let ch;r.items.forEach(o=>{if(!items[o.id]||o.ts>items[o.id].ts){items[o.id]=o;ch=1}});
  keep();localStorage.last=t0-600000;$('#st').textContent='✅ 已同步';if(ch&&!$('dialog').open)render()}
 catch{$('#st').textContent='⚠️ 未同步'}busy=0;if(again){again=0;sync()}}
function edit(t,id){const o=items[id]||{id:t+Date.now()+Math.random().toString(36).slice(2,6),t,day,date:new Date().toLocaleDateString('sv'),cur:'JPY',...(t=='bag'&&{who:person})},d=$('dialog');
 d.innerHTML='<form method="dialog">'+Object.entries(F[t]).map(([k,l])=>{const op=OPT[k+'_'+t]||OPT[k],v=esc(o[k]);if(k=='who'&&t=='bag'&&!o.who)o.who='共用';
  if(k=='day'||k=='cur'||(k=='cat'&&t=='buy')||(k=='who'&&t=='bag'))return`${l}<select name="${k}">${op.map(x=>`<option ${x==o[k]?'selected':''}>${x}</option>`).join('')}</select>`;
  return`${l}<input name="${k}" value="${v}" ${k=='amt'?'type="number" step="any" required':k=='date'?'type="date"':k=='name'?'required':''} ${op?`list="l${k}"`:''}>${op?`<datalist id="l${k}">${op.map(x=>`<option>${x}`).join('')}</datalist>`:''}`}).join('')+''+(t=='it'||t=='buy'?'<div id="ph"></div><input type="file" id="pf" accept="image/*" multiple>':'')+'<button>儲存</button> <button value="x" formnovalidate>取消</button></form>';
 let imgs=[...(o.img||[])];const ph=()=>{const h=d.querySelector('#ph');if(h)h.innerHTML=imgs.map((s,i)=>`<img src="${s}" style="width:30%" onclick="this.dispatchEvent(new CustomEvent('rm',{bubbles:true,detail:${i}}))">`).join('')+(imgs.length?'<br><small>點照片可移除（最多 3 張）</small>':'')};
 ph();d.onrm=0;d.addEventListener('rm',e=>{imgs.splice(e.detail,1);ph()});
 const pf=d.querySelector('#pf');if(pf)pf.onchange=async()=>{for(const f of pf.files){if(imgs.length>=3)break;try{const b=await createImageBitmap(f),k=Math.min(1,600/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=b.width*k;c.height=b.height*k;c.getContext('2d').drawImage(b,0,0,c.width,c.height);imgs.push(c.toDataURL('image/jpeg',.6))}catch{alert('無法讀取這張照片')}}pf.value='';ph()};
 d.querySelector('form').onsubmit=e=>{if(e.submitter.value!='x')put({...o,...Object.fromEntries(new FormData(e.target)),...(imgs.length||o.img?{img:imgs}:{})})};d.showModal()}
const del=id=>confirm('確定刪除？')&&put({...items[id],del:1});
const tog=id=>put({...items[id],done:!items[id].done});
const btns=o=>`<button onclick="edit('${o.t}','${o.id}')">✏️</button> <button onclick="del('${o.id}')">🗑️</button>`;
const addB=t=>`<button onclick="edit('${t}')">＋ 新增</button>`;
const check=o=>`<input type="checkbox" style="width:auto" ${o.done?'checked':''} onchange="tog('${o.id}')"> `;
const row=o=>`<div class="card ${o.done?'done':''}"><h3>${o.t=='food'?'':check(o)}${o.cat?'['+esc(o.cat)+'] ':''}${esc(o.name)}</h3>${o.hours?'🕒 '+esc(o.hours)+'<br>':''}${[o.addr,o.who,o.note].filter(Boolean).map(esc).join('<br>')}<br>${pics(o)}${F[o.t]==F.food?link(o.url||gm(o.q||o.name+' '+(o.addr||'')),'📍 地圖'):''}${btns(o)}</div>`;
const simple=t=>addB(t)+list(t).map(row).join('');
const places=t=>`<div id="map"></div><p><button onclick="locate()">📡 我的位置</button> ${addB(t)}<br><small>標記由 OpenStreetMap 依名稱定位，可能有偏差或找不到；可在編輯欄填座標修正。營業時間來源：Google 地圖（2026/12/21 查詢），年末年始請再確認。</small></p>`+list(t).map(row).join('');
const pages=[['✈️ 航班住宿',()=>card('去程 12/24（四）','臺灣虎航 IT210　TPE → KIX<br>7:00 起飛，10:25 抵達<br>報到：第 1 航廈')+
card('回程 12/27（日）','Jetstar 捷星 GK57　KIX → TPE<br>23:10 起飛，12/28 1:30 抵達<br>關西第 1 航廈 → 桃園第 1 航廈')+
card('🏠 金庵 KINAN（Airbnb）',img(2)+'<br>大阪市西成区天下茶屋2丁目12-18<br>正面右邊數來第 4 棟，門口鑰匙盒密碼由房東提供<br>'+link('https://www.airbnb.com.tw/rooms/1741050479620896686','Airbnb 頁面')+link(gm('大阪市西成区天下茶屋2丁目12-18'),'📍 地圖'))+
card('🧸 格局','1F：日式房間（臥室1，折疊雙人沙發床墊）、客廳、浴室、洗手間、廁所<br>2F：臥室2（2 張雙人床）、廁所<br>3F：臥室3（2 張雙人床）、臥室2（1 張雙人床）、淋浴間、廁所、洗手間、陽台')],
['📅 行程',()=>`<div class="days">${D.map(d=>`<button class="${d==day?'on':''}" onclick="day='${d}';render()">${d}</button>`).join('')}</div>${addB('it')}`+list('it').filter(o=>o.day==day).sort((a,b)=>parseInt(a.time?.replace(':',''))-parseInt(b.time?.replace(':',''))).map(o=>card(`${esc(o.time)}　${esc(o.name)}`,`🚇 ${esc(o.way||'—')}　⏳ ${esc(o.stay||'—')}<br>🏠 ${esc(o.home||'—')}<br>${o.note?esc(o.note)+'<br>':''}${pics(o)}${link(o.url,'🗺️ 路線')}${btns(o)}`)).join('')],
['🚇 交通',()=>card('關西機場 → Airbnb（電車備案）','南海機場線（往難波）→ 天下茶屋站下車 → 東出口（7-Eleven 前）步行約 5–7 分鐘'+img(1))+card('天下茶屋站 → 金庵 步行圖解',img(3))+card('接送車集合點（關西機場 T1 入境大廳）','北出口（T1N）：1F C 號門外<br>南出口（T1S）：1F D 號門外<br>上車前向司機確認預約人姓名與目的地<br>'+img(5))],
['💰 記帳',()=>{const a=list('ex'),sum=f=>['JPY','TWD'].map(c=>c+' '+a.filter(o=>o.cur==c&&f(o)).reduce((s,o)=>s+Number(o.amt),0).toLocaleString()).join('｜');
 return card('總計',sum(()=>1)+[...new Set(a.map(o=>o.who||'未填'))].map(w=>`<br>${esc(w)} 付：${sum(o=>(o.who||'未填')==w)}`).join(''))+addB('ex')+a.sort((x,y)=>(y.date||'').localeCompare(x.date||'')).map(o=>card(`${esc(o.name)}　${esc(o.cur)} ${esc(o.amt)}`,`${esc(o.date)}・${esc(o.cat)}・${esc(o.who)}<br>${btns(o)}`)).join('')}],
['🧳 行李',()=>{const a=list('bag'),of=o=>o.who||'共用';
 return`<div class="days">${['共用',...OPT.who,...new Set(a.map(of).filter(w=>w!='共用'&&!OPT.who.includes(w)))].map(w=>{const m=a.filter(o=>of(o)==w);return`<button class="${w==person?'on':''}" data-w="${esc(w)}" onclick="person=this.dataset.w;render()">${esc(w)}${m.length?` ${m.filter(o=>o.done).length}/${m.length}`:''}</button>`}).join('')}</div>`+addB('bag')+a.filter(o=>of(o)==person).map(row).join('')}],['🍜 餐廳',()=>places('food'),'food'],['🛍️ 店家',()=>places('shop'),'shop'],['⛩️ 景點',()=>places('spot'),'spot'],
['🎁 購買清單',()=>addB('buy')+['吃','用','喝','其他'].map(c=>`<h3>${c}</h3>`+(list('buy').filter(o=>c=='其他'?!['吃','用','喝'].includes(o.cat):o.cat==c).map(row).join('')||'尚無品項')).join('')],
['👫 共編',()=>card('同步設定',`<input id="u" placeholder="Apps Script 網址" value="${esc(localStorage.api)}"><input id="k" placeholder="旅伴通關碼" value="${esc(localStorage.pass)}"><button onclick="localStorage.api=$('#u').value.trim();localStorage.pass=$('#k').value;sync()">儲存並同步</button>`)]];
function render(){map?.remove();map=null;$('nav').innerHTML=pages.map((p,i)=>`<button class="${i==tab?'on':''}" onclick="tab=${i};render();scrollTo(0,0)">${p[0]}</button>`).join('');
 $('main').innerHTML=pages[tab][1]();if(pages[tab][2])draw(pages[tab][2])}
const geo=get('geo',{});let chain=Promise.resolve();
function draw(t){if(!window.L){$('#map').textContent='地圖需要網路';return}
 const m=map=L.map('map').setView([34.664,135.502],13);L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap'}).addTo(m);
 const pin=(p,n)=>map===m&&L.circleMarker(p,{color:'#b5525f',radius:8}).addTo(m).bindPopup(esc(n));
 list(t).forEach(o=>{if(o.pos)return pin(o.pos.split(',').map(Number),o.name);const q=o.q||o.addr;if(!q)return;if(geo[q])return pin(geo[q],o.name);
  chain=chain.then(async()=>{if(map!==m)return;const r=await(await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=jp&q='+encodeURIComponent(q))).json();
   if(r[0]){geo[q]=[+r[0].lat,+r[0].lon];localStorage.geo=JSON.stringify(geo);pin(geo[q],o.name)}await new Promise(f=>setTimeout(f,1100))}).catch(()=>{})})}
function locate(){const m=map;if(!m)return;m.once('locationfound',e=>L.circleMarker(e.latlng,{color:'#2b6cb0',fillOpacity:1}).addTo(m).bindPopup('我在這裡').openPopup()).once('locationerror',()=>alert('無法取得位置，請允許定位權限')).locate({setView:true,maxZoom:15})}
render();sync();setInterval(sync,20000);
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
