"use strict";
const APP_VERSION="v19";
const $=(s,el=document)=>el.querySelector(s);
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}},del(k){try{localStorage.removeItem(k)}catch{}}};
const LS={data:"shhDiary.data.v1",config:"shhDiary.githubConfig.v1",sha:"shhDiary.sha.v1",dirty:"shhDiary.dirty.v1",recent:"shhDiary.recentSearch.v1"};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,9);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const DAYS=["일","월","화","수","목","금","토"];
const pad=n=>String(n).padStart(2,"0");
const dateKey=d=>{const x=new Date(d);return `${x.getFullYear()}-${pad(x.getMonth()+1)}-${pad(x.getDate())}`};
const fmtTime=d=>{const x=new Date(d);return `${pad(x.getHours())}:${pad(x.getMinutes())}`};
const fmtDayLabel=k=>{const[y,m,d]=k.split("-").map(Number);const dt=new Date(y,m-1,d);const today=dateKey(new Date());const yest=dateKey(Date.now()-864e5);const base=`${m}월 ${d}일 (${DAYS[dt.getDay()]})`;return k===today?`오늘 · ${base}`:k===yest?`어제 · ${base}`:base};

const mascotSVG=()=>`<img class="mascot-img" src="${(typeof data!=="undefined"&&data.settings&&data.settings.profileImage)||"mascot.png"}" alt="프로필">`;
const ICONS={
 cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/><circle cx="7.5" cy="14" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="14" r="1" fill="currentColor" stroke="none"/><circle cx="16.5" cy="14" r="1" fill="currentColor" stroke="none"/><circle cx="7.5" cy="17.5" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="17.5" r="1" fill="currentColor" stroke="none"/></svg>',
 search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>',
 gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 8.5A3.5 3.5 0 1 0 12 15.5 3.5 3.5 0 1 0 12 8.5z"/><path d="M19.4 13.5a7.6 7.6 0 0 0 0-3l2-1.6-2-3.4-2.4 1a7.7 7.7 0 0 0-2.6-1.5L14 2.5h-4L9.6 5a7.7 7.7 0 0 0-2.6 1.5l-2.4-1-2 3.4 2 1.6a7.6 7.6 0 0 0 0 3l-2 1.6 2 3.4 2.4-1a7.7 7.7 0 0 0 2.6 1.5l.4 2.5h4l.4-2.5a7.7 7.7 0 0 0 2.6-1.5l2.4 1 2-3.4z"/></svg>',
 mic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
 tag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20 20 4M9 4H4v5M20 15v5h-5" opacity="0"/><path d="M10 3 8 21M16 3l-2 18M4 9h17M3 15h17"/></svg>',
 film:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 9h4M3 15h4M17 9h4M17 15h4"/></svg>',
 photo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="6" width="15" height="14" rx="2"/><path d="M18 6h1a2 2 0 0 1 2 2v10"/><circle cx="8.5" cy="11" r="1.6"/><path d="m4 18 4.5-4.5 3 3L15 13l3 3"/></svg>',
 camera:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
 reply:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 7 4 12l5 5M4 12h9a7 7 0 0 1 7 7v1"/></svg>',
 edit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
 lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5.5"/></svg>',
 trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>',
 chart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 20V10M12 20V4M19 20v-8"/></svg>',
 bell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 3h-15zM10 21a2.2 2.2 0 0 0 4 0"/></svg>',
 globe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/></svg>',
 sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg>',
 moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 14A8.5 8.5 0 1 1 10 4a7 7 0 0 0 10 10z"/></svg>',
 phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/></svg>',
 upload:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 16V4m0 0L7 9m5-5 5 5M4 20h16"/></svg>',
 download:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 4v12m0 0 5-5m-5 5-5-5M4 20h16"/></svg>',
 db:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>',
 branch:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="6" cy="5" r="2.5"/><circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="7" r="2.5"/><path d="M6 7.5v9M18 9.5c0 5-7 3-9.5 6"/></svg>',
 key:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="8" cy="15" r="5"/><path d="m11.5 11.5 8-8M17 6l3 3M14 9l2.5 2.5"/></svg>',
 dots:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="5" r="1.6"/><circle cx="12" cy="5" r="1.6"/><circle cx="19" cy="5" r="1.6"/><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/><circle cx="5" cy="19" r="1.6"/><circle cx="12" cy="19" r="1.6"/><circle cx="19" cy="19" r="1.6"/></svg>',
 expand:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 4H4v5M4 4l6 6M15 20h5v-5M20 20l-6-6"/></svg>',
 info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.5" r="1" fill="currentColor" stroke="none"/></svg>',
 pie:'<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 9 9h-9z" fill="currentColor"/><path d="M14 3.2A9 9 0 0 1 20.8 10H14z" fill="currentColor" opacity=".25"/></svg>',
 grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg>'
};

const defaultSettings={design:"chat",designResetV11:false,replyLine:true,sortAsc:true,writeMode:"inline",fontSize:14,language:"device",weekStart:0,ghostDots:false,dark:"off",theme:"plain",fontFamily:"default",customFont:null,profileImage:"",pinEnabled:false,pinHash:""};
let data=loadData();
let config=loadJSON(LS.config,{name:"",token:"",repoFullName:"",branch:"main",folder:"shh-diary"});
["name","token","repoFullName","branch","folder"].forEach(k=>{if(typeof config[k]!=="string")config[k]=k==="branch"?"main":k==="folder"?"shh-diary":""});
let remoteSha=store.get(LS.sha)||"";
let dirty=store.get(LS.dirty)==="1";
let replyTo=null, editingId=null, selecting=false, selected=new Set(), syncing=false, lastSyncAt="";
const mediaURLCache=new Map();

function loadJSON(k,f){try{const v=JSON.parse(store.get(k));if(v==null)return f;return (f&&typeof f==="object"&&!Array.isArray(f)&&typeof v==="object")?{...f,...v}:v}catch{return f}}
function loadData(){const d=loadJSON(LS.data,null);return normalizeData(d||{version:1,entries:[],deleted:{},settings:{...defaultSettings}})}
function normalizeData(d){d=(d&&typeof d==="object")?d:{};const entries=(Array.isArray(d.entries)?d.entries:[]).filter(e=>e&&typeof e==="object"&&e.id).map(e=>({text:"",media:[],tags:[],secret:false,replyTo:null,createdAt:new Date().toISOString(),updatedAt:"",...e,media:Array.isArray(e.media)?e.media:[],tags:Array.isArray(e.tags)?e.tags:[]}));return{version:1,updatedAt:d.updatedAt||"",entries,deleted:(d.deleted&&typeof d.deleted==="object")?d.deleted:{},settings:(()=>{const st={...defaultSettings,...((d.settings&&typeof d.settings==="object")?d.settings:{})};if(st.fontSize===15)st.fontSize=14;if(typeof st.theme!=="string")st.theme="plain";if(typeof st.profileImage!=="string")st.profileImage="";if(st.customFont&&typeof st.customFont!=="object")st.customFont=null;if(!st.designResetV11){st.design="chat";st.designResetV11=true}return st})()}}
function saveLocal(){try{store.set(LS.data,JSON.stringify(data))}catch(e){toast("기기 저장 공간이 부족해. 사진 용량을 줄여줘.")}store.set(LS.dirty,dirty?"1":"0");if(remoteSha)store.set(LS.sha,remoteSha)}
function saveConfig(){store.set(LS.config,JSON.stringify(config))}
function markDirty(){dirty=true;saveLocal();schedulePush()}
let toastTimer;function toast(msg){const t=$("#toast");if(!t)return;t.textContent=msg;t.classList.remove("hidden");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.add("hidden"),2600)}
const settings=()=>data.settings;
const sortedEntries=()=>[...data.entries].sort((a,b)=>settings().sortAsc?new Date(a.createdAt)-new Date(b.createdAt):new Date(b.createdAt)-new Date(a.createdAt));
const byCreatedAsc=(a,b)=>new Date(a.createdAt)-new Date(b.createdAt);
/* 답글은 시간순으로 흩어지지 않고 원글 바로 밑에 붙는다.
   원글(루트)만 정렬 순서 설정을 따르고, 답글은 원글 아래에 쓴 순서대로 묶인다. */
function threadedEntries(){
  const all=data.entries,ids=new Set(all.map(e=>e.id));
  const children=new Map(),roots=[];
  for(const e of all){
    const p=e.replyTo;
    if(p&&p!==e.id&&ids.has(p)){if(!children.has(p))children.set(p,[]);children.get(p).push(e)}
    else roots.push(e);
  }
  const seen=new Set(),out=[];
  const visit=(e,depth)=>{
    if(seen.has(e.id))return;
    seen.add(e.id);out.push({entry:e,depth});
    (children.get(e.id)||[]).slice().sort(byCreatedAsc).forEach(c=>visit(c,depth+1));
  };
  roots.sort((a,b)=>settings().sortAsc?byCreatedAsc(a,b):byCreatedAsc(b,a)).forEach(r=>visit(r,0));
  all.slice().sort(byCreatedAsc).forEach(e=>{if(!seen.has(e.id))visit(e,0)});/* 순환 참조 등 도달 못 한 글 */
  return out;
}
const entryById=id=>data.entries.find(e=>e.id===id);
const extractTags=text=>[...new Set([...String(text).matchAll(/#([^\s#]+)/g)].map(m=>m[1]))];

/* 꾸미기 테마 색상: 라이트/다크 각각 전체 색 변수로 적용된다.
   다크는 순검정이 아닌 회색(#202327 계열) 배경 + 연회색 글자. */
const THEMES={
  plain:{label:"무지 · 기본",
    light:{"--bg":"#e9e8e4","--card":"#ffffff","--pill":"#f7f6f3","--ink":"#1a1a1a","--muted":"#8e8c88","--line":"#dedbd5","--accent":"#191919"},
    dark:{"--bg":"#202327","--card":"#2a2d33","--pill":"#2e3138","--ink":"#e8e6e1","--muted":"#a7a49d","--line":"#3a3d44","--accent":"#e8e6e1"}},
  cream:{label:"크림",
    light:{"--bg":"#efe9df","--card":"#fffdf8","--pill":"#f6f1e7","--ink":"#38322a","--muted":"#9a9182","--line":"#e2d9ca","--accent":"#97835f"},
    dark:{"--bg":"#26231f","--card":"#322e28","--pill":"#38332c","--ink":"#efe7d8","--muted":"#b3a892","--line":"#45403a","--accent":"#c9b995"}},
  sage:{label:"세이지",
    light:{"--bg":"#e7eae2","--card":"#fcfdfa","--pill":"#f0f2ec","--ink":"#2c332a","--muted":"#8b9284","--line":"#d9ded2","--accent":"#77826c"},
    dark:{"--bg":"#20261f","--card":"#2b332a","--pill":"#313a30","--ink":"#e6ecdf","--muted":"#a9b39e","--line":"#3d473c","--accent":"#b3bfa9"}},
  sky:{label:"하늘",
    light:{"--bg":"#e6ebef","--card":"#fcfdfe","--pill":"#eef2f5","--ink":"#2b343c","--muted":"#8b98a3","--line":"#d5dde3","--accent":"#71879a"},
    dark:{"--bg":"#1f252c","--card":"#29313a","--pill":"#2f3842","--ink":"#e3ebf2","--muted":"#a2b2c2","--line":"#3b4652","--accent":"#aec0cf"}},
  lavender:{label:"라벤더",
    light:{"--bg":"#eae8ef","--card":"#fdfcfe","--pill":"#f1eff5","--ink":"#33303e","--muted":"#9792a4","--line":"#dbd7e4","--accent":"#857d9c"},
    dark:{"--bg":"#24222e","--card":"#302d3d","--pill":"#363345","--ink":"#eae6f5","--muted":"#aca5c4","--line":"#43405a","--accent":"#bdb6cd"}},
  peach:{label:"복숭아",
    light:{"--bg":"#f0e9e2","--card":"#fffdfa","--pill":"#f6efe8","--ink":"#3a322c","--muted":"#a2988c","--line":"#e4d9cd","--accent":"#a37f66"},
    dark:{"--bg":"#2a2320","--card":"#362d28","--pill":"#3d332d","--ink":"#f3e7db","--muted":"#bda894","--line":"#4c4038","--accent":"#cfb096"}},
  mono:{label:"모노",
    light:{"--bg":"#ececec","--card":"#ffffff","--pill":"#f6f6f6","--ink":"#141414","--muted":"#8b8b8b","--line":"#dcdcdc","--accent":"#141414"},
    dark:{"--bg":"#202327","--card":"#2a2d33","--pill":"#2e3138","--ink":"#ececec","--muted":"#a8a8a8","--line":"#3a3d44","--accent":"#ececec"}}
};
/* 폰트: 시스템 폰트 스택 + 커스텀 폰트 파일 업로드(설정에 저장돼 동기화됨) */
const FONTS={
  default:{label:"기본",stack:'-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",sans-serif'},
  rounded:{label:"둥근",stack:'ui-rounded,"SF Pro Rounded","Apple SD Gothic Neo","Noto Sans KR",sans-serif'},
  myeongjo:{label:"명조",stack:'Georgia,"Apple Myungjo","Noto Serif KR","Nanum Myeongjo",serif'},
  gothic:{label:"고딕",stack:'"Noto Sans KR","Apple SD Gothic Neo",-apple-system,sans-serif'}
};
let customFontLoadedFor="";
function applyCustomFont(){
  const cf=settings().customFont;
  if(!cf||!cf.dataUrl)return;
  if(customFontLoadedFor===cf.name)return;
  customFontLoadedFor=cf.name;
  try{
    const face=new FontFace("ShhCustomFont",`url(${cf.dataUrl})`);
    face.load().then(f=>{document.fonts.add(f);applySettings()}).catch(()=>{});
  }catch{}
}
function fontStack(){
  const s=settings();
  if(s.fontFamily==="custom"&&s.customFont)return `"ShhCustomFont",${FONTS.default.stack}`;
  return (FONTS[s.fontFamily]||FONTS.default).stack;
}
function applySettings(){
  const s=settings();
  document.documentElement.style.setProperty("--font",s.fontSize+"px");
  document.documentElement.style.setProperty("--font-family",fontStack());
  applyCustomFont();
  /* 다크모드: '기기 설정에 맞추기'는 시스템(prefers-color-scheme)을 따르고,
     시스템이 바뀌면 init의 change 리스너가 다시 적용한다. */
  const dark=s.dark==="always"||(s.dark==="device"&&matchMedia("(prefers-color-scheme: dark)").matches);
  document.body.classList.toggle("dark",dark);
  const theme=THEMES[s.theme]||THEMES.plain;
  const vars=dark?theme.dark:theme.light;
  Object.entries(vars).forEach(([k,v])=>document.documentElement.style.setProperty(k,v));
  document.body.dataset.theme=s.theme in THEMES?s.theme:"plain";
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content",vars["--bg"]);
  const hm=$("#homeMascot");if(hm)hm.innerHTML=mascotSVG();
  $("#composer").classList.toggle("hidden",s.writeMode!=="inline");
  $("#fab").classList.toggle("hidden",s.writeMode!=="fab");
}

function mediaSrc(m){return m.dataUrl||mediaURLCache.get(m.id)||""}
function collageCellHTML(m,i,extra){
  const src=mediaSrc(m);
  let inner;
  if(!src){if(m.path)fetchMedia(m);inner=`<div class="media-loading">불러오는 중…</div>`}
  else if(m.type==="video")inner=`<video src="${src}" muted playsinline preload="metadata"></video><span class="play-badge" aria-hidden="true">▶</span>`;
  else inner=`<img src="${src}" alt="일기 사진" loading="lazy">`;
  const more=extra?`<span class="collage-more">+${extra}</span>`:"";
  return `<div class="collage-cell" data-media-index="${i}" role="button" aria-label="${m.type==="video"?"동영상":"사진"} 크게 보기">${inner}${more}</div>`;
}
/* 사진 개수별 콜라주: 1장 작은 정사각 / 2장 나란히 / 3장 왼쪽 큰 1+오른쪽 2단 /
   4장 2x2 / 5장 이상 3열 그리드(6칸까지 보이고 넘치면 마지막 칸에 +N) */
function mediaCollageHTML(media,inBubble=false){
  const n=media.length;
  const shown=n>6?6:n;
  const cells=media.slice(0,shown).map((m,i)=>collageCellHTML(m,i,(n>6&&i===shown-1)?n-shown:0)).join("");
  return `<div class="collage collage-${Math.min(n,5)}${inBubble?" in-bubble":""}">${cells}</div>`;
}
function entryHTML(e,{showDate=false,prevId=null,lineAbove=false,depth=null}={}){
  const parent=e.replyTo?entryById(e.replyTo):null;
  /* 답장은 원글보다 한 단계 들여쓰기(tab). 중첩 답장은 단계별로 더 들어가되 최대 3단계까지만. */
  const d=depth==null?(parent?1:0):depth;
  const indent=Math.min(d,3);
  const quote=parent?`<div class="reply-quote">${esc(parent.secret?"비밀 일기":(parent.text||"사진").slice(0,80))}</div>`:"";
  const line=parent&&settings().replyLine&&(lineAbove||prevId===parent.id)?`<div class="reply-line" aria-hidden="true"></div>`:"";
  let body;
  if(e.secret)body=`<div class="bubble secret-bubble">${ICONS.lock}<span>비밀 일기 · 눌러서 보기</span></div>`;
  else if(e.media&&e.media.length&&!e.text)body=quote?`<div class="reply-media">${quote}${mediaCollageHTML(e.media)}</div>`:mediaCollageHTML(e.media);
  else body=`<div class="bubble">${quote}${esc(e.text)}${e.media&&e.media.length?mediaCollageHTML(e.media,true):""}${e.tags&&e.tags.length?`<div class="tags">${e.tags.map(t=>"#"+esc(t)).join(" ")}</div>`:""}</div>`;
  const check=selecting?`<button class="check ${selected.has(e.id)?"on":""}" data-check="${e.id}">${selected.has(e.id)?"✓":""}</button>`:"";
  return `<div class="entry-row ${selecting?"selecting":""}${d>0?" is-reply":""}" data-id="${e.id}" data-depth="${d}" style="--depth:${indent}">${line}${check}${body}<span class="time">${fmtTime(e.createdAt)}</span></div>`;
}
function renderHome(scrollBottom=true){
  const home=$("#home");const s=settings();
  home.className="home"+(s.design!=="chat"?" design-"+s.design:"");
  const threaded=threadedEntries();
  $("#datePill").innerHTML=`${ICONS.cal}<span>${fmtDayLabel(dateKey(new Date())).replace("오늘 · ","")}</span>`;
  if(!threaded.length){home.innerHTML=`<div class="empty"><div class="mascot-wrap">${mascotSVG()}</div>아직 일기가 없어.<br>아래 칸에 오늘 일을 적어봐.</div>`;return}
  /* 날짜 구분은 원글 기준. 답글은 다른 날 썼어도 원글 날짜 아래에 붙는다.
     카드형은 미리보기처럼 왼쪽 날짜 열+세로선, 오른쪽 카드 열로 묶는다. */
  const sections=[];let cur=null;
  threaded.forEach(({entry:e,depth},i)=>{
    if(depth===0){
      const k=dateKey(e.createdAt);
      if(!cur||cur.key!==k){cur={key:k,rows:[]};sections.push(cur)}
    }
    if(!cur){cur={key:dateKey(e.createdAt),rows:[]};sections.push(cur)}
    cur.rows.push(entryHTML(e,{prevId:threaded[i-1]?.entry.id||null,lineAbove:depth>0,depth}));
  });
  let html="";
  sections.forEach(sec=>{
    const[y,m,d]=sec.key.split("-").map(Number);
    const dow=DAYS[new Date(y,m-1,d).getDay()];
    if(s.design==="card"){
      html+=`<div class="card-day"><div class="card-date-col"><b>${d}</b><small>${dow}요일</small></div><div class="card-col">${sec.rows.join("")}</div></div>`;
    }else if(s.design==="bigcard"){
      const today=sec.key===dateKey(new Date());
      html+=`<div class="big-date"><b>${d}</b><span><strong>${dow}요일</strong><small>${m}월${today?" · 오늘":""}</small></span></div>`+sec.rows.join("");
    }else{
      html+=`<div class="day-sep">${fmtDayLabel(sec.key)}</div>`+sec.rows.join("");
    }
  });
  home.innerHTML=html;
  bindEntryRows(home);
  if(scrollBottom&&s.sortAsc)requestAnimationFrame(()=>window.scrollTo(0,document.body.scrollHeight));
}
function mediaFileName(m){
  if(m.name)return m.name;
  const ext=((m.mime||"image/jpeg").split("/")[1]||"jpg").replace("jpeg","jpg");
  return `쉿일기-${m.id}.${ext}`;
}
function openLightbox(entry,startIndex=0){
  const items=(entry&&entry.media)||[];
  if(!items.length)return;
  document.querySelector(".lightbox")?.remove();
  let idx=Math.min(Math.max(startIndex,0),items.length-1);
  const box=document.createElement("div");box.className="lightbox";
  box.innerHTML=`
    <div class="lightbox-top">
      <span class="lightbox-count"></span>
      <span class="lightbox-actions">
        <a class="lightbox-btn lightbox-download" aria-label="다운로드" title="다운로드">${ICONS.download}</a>
        <button class="lightbox-btn lightbox-close" type="button" aria-label="닫기">✕</button>
      </span>
    </div>
    <button class="lightbox-nav lightbox-prev" type="button" aria-label="이전">‹</button>
    <div class="lightbox-stage"></div>
    <button class="lightbox-nav lightbox-next" type="button" aria-label="다음">›</button>`;
  document.body.appendChild(box);
  const stage=$(".lightbox-stage",box),count=$(".lightbox-count",box),dl=$(".lightbox-download",box);
  const prev=$(".lightbox-prev",box),next=$(".lightbox-next",box);
  function close(){box.remove();document.removeEventListener("keydown",onKey)}
  function show(i){
    idx=(i+items.length)%items.length;
    const m=items[idx],src=mediaSrc(m);
    count.textContent=items.length>1?`${idx+1} / ${items.length}`:"";
    prev.classList.toggle("hidden",items.length<2);
    next.classList.toggle("hidden",items.length<2);
    if(src){dl.href=src;dl.setAttribute("download",mediaFileName(m));dl.classList.remove("hidden")}
    else dl.classList.add("hidden");
    if(!src){if(m.path)fetchMedia(m);stage.innerHTML=`<div class="lightbox-loading">불러오는 중…</div>`;return}
    stage.innerHTML=m.type==="video"
      ?`<video src="${src}" controls autoplay playsinline></video>`
      :`<img src="${src}" alt="일기 사진 크게 보기">`;
  }
  function onKey(e){
    if(e.key==="Escape")close();
    else if(e.key==="ArrowLeft")show(idx-1);
    else if(e.key==="ArrowRight")show(idx+1);
  }
  document.addEventListener("keydown",onKey);
  $(".lightbox-close",box).onclick=close;
  prev.onclick=e=>{e.stopPropagation();show(idx-1)};
  next.onclick=e=>{e.stopPropagation();show(idx+1)};
  dl.onclick=e=>e.stopPropagation();
  box.addEventListener("click",e=>{if(e.target===box||e.target===stage)close()});
  let startX=null,startY=null;
  box.addEventListener("pointerdown",e=>{startX=e.clientX;startY=e.clientY});
  box.addEventListener("pointerup",e=>{
    if(startX==null)return;
    const dx=e.clientX-startX,dy=e.clientY-startY;startX=startY=null;
    if(Math.abs(dx)>44&&Math.abs(dx)>Math.abs(dy)*1.4)show(idx+(dx<0?1:-1));
  });
  show(idx);
}
function bindEntryRows(root){
  root.querySelectorAll(".entry-row").forEach(row=>{
    const id=row.dataset.id;let timer=null,long=false;
    row.addEventListener("pointerdown",()=>{long=false;timer=setTimeout(()=>{long=true;if(!selecting)openContextMenu(id)},480)});
    ["pointerup","pointerleave","pointercancel"].forEach(ev=>row.addEventListener(ev,()=>clearTimeout(timer)));
    row.addEventListener("contextmenu",e=>{e.preventDefault();if(!selecting)openContextMenu(id)});
    row.addEventListener("click",e=>{
      if(e.target.closest("[data-check]")||selecting){toggleSelect(id);return}
      const entry=entryById(id);
      const cell=e.target.closest(".collage-cell");
      if(cell&&!long&&entry){openLightbox(entry,Number(cell.dataset.mediaIndex)||0);return}
      if(entry&&entry.secret)revealSecret(entry);
    });
  });
}
async function revealSecret(entry){
  if(settings().pinEnabled&&settings().pinHash){const ok=await askPin("비밀번호를 입력해줘");if(!ok)return}
  entry._revealed=true;
  const row=document.querySelector(`.entry-row[data-id="${entry.id}"]`);
  if(row){const tmp={...entry,secret:false};row.outerHTML=entryHTML(tmp,{lineAbove:!!row.querySelector(".reply-line"),depth:+row.dataset.depth||0});bindEntryRows($("#home"))}
}
function toggleSelect(id){selected.has(id)?selected.delete(id):selected.add(id);renderHome(false);renderSelectBar()}
function renderSelectBar(){
  document.querySelector(".select-bar")?.remove();
  if(!selecting)return;
  const bar=document.createElement("div");bar.className="select-bar";
  bar.innerHTML=`<span style="padding:0 8px;color:var(--muted)">${selected.size}개 선택</span><button id="selCancel">취소</button><button id="selDelete" class="del">삭제</button>`;
  document.body.appendChild(bar);
  $("#selCancel").onclick=exitSelect;
  $("#selDelete").onclick=()=>{if(!selected.size)return toast("삭제할 일기를 선택해줘.");confirmSheet(`${selected.size}개 일기를 삭제할까?`,()=>{[...selected].forEach(id=>deleteEntry(id,true));exitSelect();markDirty();renderHome(false);toast("삭제했어.")})};
}
function exitSelect(){selecting=false;selected.clear();renderSelectBar();renderHome(false)}

/* composer */
function autoGrow(){const t=$("#input");t.style.height="auto";t.style.height=Math.min(t.scrollHeight,110)+"px";$("#sendBtn").classList.toggle("hidden",!t.value.trim());$("#micBtn").classList.toggle("hidden",!!t.value.trim())}
function addEntry(text,media=[]){
  const now=new Date().toISOString();
  const e={id:uid(),text:text.trim(),media,tags:extractTags(text),secret:false,replyTo:replyTo?replyTo.id:null,createdAt:now,updatedAt:now};
  data.entries.push(e);replyTo=null;renderReplyBar();markDirty();renderHome();return e;
}
function renderReplyBar(){
  const bar=$("#replyBar");
  if(!replyTo){bar.classList.add("hidden");bar.innerHTML="";return}
  bar.classList.remove("hidden");
  bar.innerHTML=`<span>답장: ${esc((replyTo.text||"사진").slice(0,40))}</span><button id="replyCancel">✕</button>`;
  $("#replyCancel").onclick=()=>{replyTo=null;renderReplyBar()};
}
function submitInput(){
  const t=$("#input");const text=t.value.trim();if(!text)return;
  if(editingId){const e=entryById(editingId);if(e){e.text=text;e.tags=extractTags(text);e.updatedAt=new Date().toISOString()}editingId=null;markDirty();renderHome(false);toast("수정했어.")}
  else addEntry(text);
  t.value="";autoGrow();
}
function fileToMedia(file){
  return new Promise((resolve,reject)=>{
    const isVideo=file.type.startsWith("video/");
    if(isVideo||file.size<900000){const r=new FileReader();r.onload=()=>resolve({id:uid(),type:isVideo?"video":"image",mime:file.type,name:file.name,dataUrl:r.result});r.onerror=reject;r.readAsDataURL(file);return}
    const img=new Image();const url=URL.createObjectURL(file);
    img.onload=()=>{const scale=Math.min(1,1400/Math.max(img.width,img.height));const c=document.createElement("canvas");c.width=Math.round(img.width*scale);c.height=Math.round(img.height*scale);c.getContext("2d").drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);resolve({id:uid(),type:"image",mime:"image/jpeg",name:file.name,dataUrl:c.toDataURL("image/jpeg",.82)})};
    img.onerror=reject;img.src=url;
  });
}
async function attachFiles(files){
  const list=[...files];if(!list.length)return;
  toast("첨부하는 중…");
  const media=[];for(const f of list){try{media.push(await fileToMedia(f))}catch{}}
  if(media.length){addEntry("",media);toast("추가했어.")}
}

/* sheets */
function openSheet(html,center=false){const s=$("#sheet");$("#sheetBody").className="sheet"+(center?" center":"");$("#sheetBody").innerHTML=html;s.classList.remove("hidden")}
function closeSheet(){$("#sheet").classList.add("hidden")}
$("#sheet")?.addEventListener("click",e=>{if(e.target.id==="sheet")closeSheet()});
function confirmSheet(msg,onYes){
  openSheet(`<h2>${esc(msg)}</h2><button class="primary-btn" id="cfYes" style="background:var(--red);color:#fff">삭제</button><button class="ghost-btn" id="cfNo">취소</button>`,true);
  $("#cfYes").onclick=()=>{closeSheet();onYes()};$("#cfNo").onclick=closeSheet;
}
function deleteEntry(id,silent=false){
  data.entries=data.entries.filter(e=>e.id!==id);
  data.deleted[id]=new Date().toISOString();
  if(!silent){markDirty();renderHome(false)}
}
function openContextMenu(id){
  const e=entryById(id);if(!e)return;
  openSheet(`<div class="ctx-menu">
    <button data-act="reply">${ICONS.reply}답장하기</button>
    <button data-act="edit">${ICONS.edit}편집</button>
    <button data-act="image">${ICONS.photo}이미지로</button>
    <button data-act="secret">${ICONS.lock}${e.secret?"비밀 해제":"비밀로 하기"}</button>
    <button data-act="select">${ICONS.check}선택</button>
    <button data-act="delete" class="danger">${ICONS.trash}삭제</button>
  </div>`,true);
  $("#sheetBody").querySelectorAll("[data-act]").forEach(b=>b.onclick=()=>{
    const act=b.dataset.act;closeSheet();
    if(act==="reply"){replyTo=e;renderReplyBar();$("#input").focus()}
    else if(act==="edit"){editingId=id;$("#input").value=e.text||"";autoGrow();$("#input").focus();toast("아래 칸에서 고치고 ↑를 눌러줘.")}
    else if(act==="image")exportEntryImage(e);
    else if(act==="secret"){e.secret=!e.secret;e.updatedAt=new Date().toISOString();markDirty();renderHome(false);toast(e.secret?"비밀로 했어.":"비밀을 풀었어.")}
    else if(act==="select"){selecting=true;selected=new Set([id]);renderHome(false);renderSelectBar()}
    else if(act==="delete")confirmSheet("이 일기를 삭제할까?",()=>{deleteEntry(id);toast("삭제했어.")});
  });
}
function exportEntryImage(e){
  const c=document.createElement("canvas");c.width=900;
  const ctx=c.getContext("2d");ctx.font="34px -apple-system,'Apple SD Gothic Neo',sans-serif";
  const text=e.secret?"비밀 일기":(e.text||"사진");
  const lines=[];let line="";
  for(const ch of text){if(ch==="\n"||ctx.measureText(line+ch).width>740){lines.push(line);line=ch==="\n"?"":ch}else line+=ch}
  if(line)lines.push(line);
  c.height=Math.max(360,190+lines.length*52);
  ctx.fillStyle="#eceae5";ctx.fillRect(0,0,c.width,c.height);
  ctx.fillStyle="#fff";const bh=c.height-140;
  ctx.beginPath();ctx.roundRect(50,60,800,bh,36);ctx.fill();
  ctx.fillStyle="#191919";ctx.font="34px -apple-system,'Apple SD Gothic Neo',sans-serif";
  lines.forEach((l,i)=>ctx.fillText(l,90,130+i*52));
  ctx.fillStyle="#8a8782";ctx.font="26px -apple-system,sans-serif";
  ctx.fillText(`${fmtDayLabel(dateKey(e.createdAt))} ${fmtTime(e.createdAt)}`,90,c.height-42);
  const a=document.createElement("a");a.download=`shh-diary-${dateKey(e.createdAt)}.png`;a.href=c.toDataURL("image/png");a.click();
  toast("이미지로 저장했어.");
}
function openPlusMenu(){
  const menu=$("#plusMenu");
  if(!menu.classList.contains("hidden")){menu.classList.add("hidden");return}
  menu.innerHTML=`
    <button data-p="tag">${ICONS.tag}태그</button>
    <button data-p="vlog">${ICONS.film}브이로그 만들기</button>
    <button data-p="library">${ICONS.photo}보관함에서 선택</button>
    <button data-p="camera">${ICONS.camera}사진 찍기</button>`;
  menu.classList.remove("hidden");
  menu.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{
    menu.classList.add("hidden");const p=b.dataset.p;
    if(p==="tag"){const t=$("#input");t.value=(t.value?t.value+" ":"")+"#";autoGrow();t.focus()}
    else if(p==="vlog")$("#videoPicker").click();
    else if(p==="library")$("#filePicker").click();
    else if(p==="camera")$("#cameraPicker").click();
  });
}

/* pages */
function showPage(id){["calendarPage","searchPage","statsPage","settingsPage"].forEach(p=>$("#"+p).classList.toggle("hidden",p!==id));window.scrollTo(0,0)}
function closePages(){showPage(null);renderHome(false)}
const pageHead=(title,right="")=>`<div class="page-head"><button class="back-btn" data-back>‹</button><h1>${title}</h1>${right||'<span class="head-spacer"></span>'}</div>`;
function bindBack(root){root.querySelectorAll("[data-back]").forEach(b=>b.onclick=closePages)}

let calCursor=new Date();calCursor.setDate(1);
let calSelected=dateKey(new Date());
function renderCalendar(keepScroll=false){
  const prevScroll=keepScroll?$('#calendarPage').scrollTop:0;
  const page=$("#calendarPage");const y=calCursor.getFullYear(),m=calCursor.getMonth();
  const first=new Date(y,m,1);const startOffset=(first.getDay()-settings().weekStart+7)%7;
  const daysInMonth=new Date(y,m+1,0).getDate();
  const hasDay=new Set(data.entries.map(e=>dateKey(e.createdAt)));
  const weekNames=[...Array(7)].map((_,i)=>DAYS[(settings().weekStart+i)%7]);
  let cells="";
  for(let i=0;i<startOffset;i++)cells+=`<div class="cal-day dim"><span></span><div class="dot"></div></div>`;
  for(let d=1;d<=daysInMonth;d++){
    const k=`${y}-${pad(m+1)}-${pad(d)}`;const dow=new Date(y,m,d).getDay();
    const cls=["cal-day",dow===0?"sun":"",dow===6?"sat":"",hasDay.has(k)?"has":"",k===dateKey(new Date())?"today":"",k===calSelected?"selected":""].join(" ");
    const dot=settings().ghostDots?`<div class="dot" style="width:14px;height:14px;background:none">${mascotSVG()}</div>`:`<div class="dot"></div>`;
    cells+=`<button class="${cls}" data-day="${k}"><span>${d}</span>${dot}</button>`;
  }
  const totalCells=startOffset+daysInMonth;for(let i=totalCells;i<42;i++)cells+=`<div class="cal-day dim"><span></span><div class="dot"></div></div>`;
  /* 달력도 홈과 같은 묶음: 원글 날짜 기준으로 답장이 원글 바로 밑에 붙는다 */
  const dayEntries=[];let rootDay=null;
  threadedEntries().forEach(({entry:e,depth})=>{if(depth===0)rootDay=dateKey(e.createdAt);if(rootDay===calSelected)dayEntries.push({entry:e,depth})});
  page.innerHTML=`<div class="page-inner">
    <div class="page-head cal-head"><button class="back-btn" data-back>‹</button>
      <div style="display:flex;gap:6px;align-items:center">
        <button class="back-btn" id="calPrev">‹</button>
        <span class="month-pill">${y}년 ${m+1}월</span>
        <button class="back-btn" id="calNext">›</button>
      </div>
      <button class="today-btn" id="calToday">오늘</button></div>
    <div class="cal-week">${weekNames.map((w,i)=>`<div class="${w==="일"?"sun":w==="토"?"sat":""}">${w}</div>`).join("")}</div>
    <div class="cal-grid">${cells}</div>
    <div class="cal-entries"><h2>${y}년 ${m+1}월 ${Number(calSelected.split("-")[2])}일 (${DAYS[new Date(calSelected+"T12:00").getDay()]})</h2>
    ${dayEntries.length?dayEntries.map(({entry:e,depth},i)=>entryHTML(e,{prevId:dayEntries[i-1]?.entry.id||null,lineAbove:depth>0,depth})).join(""):'<p style="color:var(--muted)">이 날은 일기가 없어.</p>'}</div>
  </div>`;
  bindBack(page);bindEntryRows(page);
  $("#calPrev").onclick=()=>{calCursor.setMonth(m-1);renderCalendar(true)};
  $("#calNext").onclick=()=>{calCursor.setMonth(m+1);renderCalendar(true)};
  $("#calToday").onclick=()=>{calCursor=new Date();calCursor.setDate(1);calSelected=dateKey(new Date());renderCalendar()};
  page.querySelectorAll("[data-day]").forEach(b=>b.onclick=()=>{calSelected=b.dataset.day;renderCalendar(true)});
  showPage("calendarPage");
  if(keepScroll)page.scrollTop=prevScroll;
}

function renderSearch(query=""){
  const page=$("#searchPage");
  const allTags=[...new Set(data.entries.flatMap(e=>e.tags||[]))];
  const recent=loadJSON(LS.recent,[]);
  let results="";
  if(query){
    const q=query.replace(/^#/,"").toLowerCase();
    const hits=sortedEntries().filter(e=>!e.secret&&((e.text||"").toLowerCase().includes(q)||(e.tags||[]).some(t=>t.toLowerCase().includes(q))));
    let lastDay="";
    results=hits.map(e=>{const k=dateKey(e.createdAt);const head=k!==lastDay?`<div class="result-date">${fmtDayLabel(k)}</div>`:"";lastDay=k;return head+entryHTML(e,{prevId:hits[hits.indexOf(e)-1]?.id||null})}).join("")||'<p style="color:var(--muted);margin-top:20px">검색 결과가 없어.</p>';
  }
  page.innerHTML=`<div class="page-inner">
    <div class="search-row"><div class="search-pill">${ICONS.search}<input id="searchInput" placeholder="글·#태그로 검색" value="${esc(query)}"></div><button id="searchClose" style="font-size:22px;padding:8px">✕</button></div>
    <div class="section-label">태그</div>
    ${allTags.length?`<div class="tag-chips">${allTags.map(t=>`<button class="tag-chip" data-tag="${esc(t)}">#${esc(t)}</button>`).join("")}</div>`:'<p class="note" style="margin-left:4px">일기에 해시태그를 달면 여기서 태그로 검색할 수 있어요</p>'}
    <div class="section-label">최근 검색</div>
    ${recent.length?recent.map(r=>`<button class="recent-item" data-recent="${esc(r)}"><span>${esc(r)}</span><span style="color:var(--muted)">↗</span></button>`).join(""):'<p style="text-align:center;color:var(--muted);padding:26px 0">검색 기록이 없어요</p>'}
    <div class="search-results">${results}</div>
  </div>`;
  showPage("searchPage");bindEntryRows(page);
  const input=$("#searchInput");input.focus();input.setSelectionRange(input.value.length,input.value.length);
  let deb;input.addEventListener("input",()=>{clearTimeout(deb);deb=setTimeout(()=>renderSearch(input.value.trim()),350)});
  input.addEventListener("keydown",e=>{if(e.key==="Enter"&&input.value.trim()){const r=[input.value.trim(),...recent.filter(x=>x!==input.value.trim())].slice(0,10);store.set(LS.recent,JSON.stringify(r));renderSearch(input.value.trim())}});
  $("#searchClose").onclick=closePages;
  page.querySelectorAll("[data-tag]").forEach(b=>b.onclick=()=>renderSearch("#"+b.dataset.tag));
  page.querySelectorAll("[data-recent]").forEach(b=>b.onclick=()=>renderSearch(b.dataset.recent));
}

let statsRange="month";
function renderStats(){
  const page=$("#statsPage");const now=new Date();
  const inRange=e=>{const d=new Date(e.createdAt);if(statsRange==="month")return d.getFullYear()===now.getFullYear()&&d.getMonth()===now.getMonth();if(statsRange==="year")return d.getFullYear()===now.getFullYear();return true};
  const list=data.entries.filter(inRange);
  const days=new Set(list.map(e=>dateKey(e.createdAt)));
  const chars=list.reduce((n,e)=>n+(e.text||"").length,0);
  const allDays=new Set(data.entries.map(e=>dateKey(e.createdAt)));
  let streak=0;{let d=new Date();if(!allDays.has(dateKey(d)))d=new Date(Date.now()-864e5);while(allDays.has(dateKey(d))){streak++;d=new Date(d-864e5)}}
  let best=0,run=0,prev=null;[...allDays].sort().forEach(k=>{run=prev&&new Date(k)-new Date(prev)===864e5?run+1:1;best=Math.max(best,run);prev=k});
  const counts={};data.entries.forEach(e=>{const k=dateKey(e.createdAt);counts[k]=(counts[k]||0)+1});
  let grass="";const start=new Date(now.getFullYear(),0,1);start.setDate(start.getDate()-start.getDay());
  for(let d=new Date(start);d<=now;d=new Date(d.getTime()+864e5)){const n=counts[dateKey(d)]||0;grass+=`<i class="${n?"l"+Math.min(4,n):""}" title="${dateKey(d)} ${n}개"></i>`}
  const months=[...Array(12)].map((_,i)=>data.entries.filter(e=>{const d=new Date(e.createdAt);return d.getFullYear()===now.getFullYear()&&d.getMonth()===i}).length);
  const maxM=Math.max(1,...months);
  page.innerHTML=`<div class="page-inner">${pageHead("통계")}
    <div class="seg">${[["month","이번 달"],["year","올해"],["all","전체 기간"]].map(([v,l])=>`<button data-range="${v}" class="${statsRange===v?"sel":""}">${l}</button>`).join("")}</div>
    <div class="stat-grid"><div class="stat-card"><b>${list.length}</b><span>일기 수</span></div><div class="stat-card"><b>${days.size}</b><span>쓴 날</span></div></div>
    <div class="stat-grid3"><div class="stat-card"><b>${chars}</b><span>쓴 글자 수</span></div><div class="stat-card"><b>${streak}<small style="font-size:16px;color:var(--muted)"> 일</small></b><span>지금 연속</span></div><div class="stat-card"><b>${best}<small style="font-size:16px;color:var(--muted)"> 일</small></b><span>최장 연속</span></div></div>
    <div class="group-label" style="display:flex;justify-content:space-between"><span>쓴 날</span><span>${now.getFullYear()}</span></div>
    <div class="grass-card"><div class="grass">${grass}</div><p class="note" style="text-align:right;margin:8px 0 0">적음 ▢▢▢▢▢ 많음</p></div>
    <div class="group-label">월별 일기</div>
    <div class="bar-card"><div class="bars">${months.map((n,i)=>`<div class="bar-col ${i===now.getMonth()?"cur":""}"><span class="n">${n||""}</span><div class="bar" style="height:${Math.round(n/maxM*120)}px"></div><span class="m">${i+1}월</span></div>`).join("")}</div></div>
  </div>`;
  bindBack(page);showPage("statsPage");
  page.querySelectorAll("[data-range]").forEach(b=>b.onclick=()=>{statsRange=b.dataset.range;renderStats()});
}

/* PIN */
async function sha256(text){const buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(text));return[...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("")}
function pinPadHTML(){return[1,2,3,4,5,6,7,8,9,"",0,"⌫"].map(n=>n===""?"<span></span>":`<button data-pin="${n}">${n}</button>`).join("")}
function askPin(title){
  return new Promise(resolve=>{
    let pin="";
    openSheet(`<div style="text-align:center"><div class="mascot-wrap" style="margin:0 auto">${mascotSVG()}</div><h2 style="margin-top:12px">${esc(title)}</h2>
    <div class="pin-dots" id="sheetPinDots" style="justify-content:center"><span></span><span></span><span></span><span></span></div>
    <div class="pin-pad" id="sheetPinPad" style="justify-content:center;margin:0 auto">${pinPadHTML()}</div>
    <button class="ghost-btn" id="pinCancel">취소</button></div>`,true);
    const dots=()=>$("#sheetPinDots").querySelectorAll("span").forEach((s,i)=>s.classList.toggle("fill",i<pin.length));
    $("#pinCancel").onclick=()=>{closeSheet();resolve(null)};
    $("#sheetPinPad").querySelectorAll("[data-pin]").forEach(b=>b.onclick=async()=>{
      const v=b.dataset.pin;
      if(v==="⌫")pin=pin.slice(0,-1);else if(pin.length<4)pin+=v;
      dots();
      if(pin.length===4){const hash=await sha256(pin);closeSheet();resolve(hash)}
    });
  });
}
async function setupLock(){
  const s=settings();
  if(!s.pinEnabled||!s.pinHash||sessionStorage.getItem("shhDiary.unlocked")==="1")return;
  const lock=$("#lock");lock.classList.remove("hidden");
  $("#lockMascot").innerHTML=mascotSVG();
  let pin="";
  const pad=$("#pinPad");pad.innerHTML=pinPadHTML();
  const dots=()=>$("#pinDots").querySelectorAll("span").forEach((x,i)=>x.classList.toggle("fill",i<pin.length));
  pad.querySelectorAll("[data-pin]").forEach(b=>b.onclick=async()=>{
    const v=b.dataset.pin;
    if(v==="⌫")pin=pin.slice(0,-1);else if(pin.length<4)pin+=v;
    dots();
    if(pin.length===4){
      if(await sha256(pin)===s.pinHash){sessionStorage.setItem("shhDiary.unlocked","1");lock.classList.add("hidden")}
      else{pin="";dots();lock.classList.add("shake");setTimeout(()=>lock.classList.remove("shake"),400);toast("비밀번호가 달라.")}
    }
  });
}

/* settings */
function storageInfo(){
  let bytes=0,mediaBytes=0,photoBytes=0,videoBytes=0;
  data.entries.forEach(e=>(e.media||[]).forEach(m=>{if(m.dataUrl){const n=m.dataUrl.length*3/4;mediaBytes+=n;if(m.type==="video")videoBytes+=n;else photoBytes+=n}}));
  try{bytes=(store.get(LS.data)||"").length}catch{}
  const fmt=n=>n>1048576?(n/1048576).toFixed(2)+" MB":n>1024?(n/1024).toFixed(1)+" KB":Math.round(n)+" B";
  return{total:fmt(bytes),media:fmt(mediaBytes),photo:fmt(photoBytes),video:fmt(videoBytes),diary:fmt(Math.max(0,bytes-mediaBytes))};
}
function renderSettings(){
  const page=$("#settingsPage");const s=settings();const st=storageInfo();
  const tog=(key)=>`<button class="toggle ${s[key]?"on":""}" data-toggle="${key}" aria-label="토글"></button>`;
  const check='<span class="check-badge">✓</span>';
  const choice=(group,val,cap,preview)=>`<div class="choice ${s[group]===val?"sel":""}"><button class="preview" data-choice="${group}:${val}">${preview}</button><div class="cap">${s[group]===val?check:'<span class="radio"></span>'}<span>${cap}</span></div></div>`;
  const pvChat=`<div class="pv-day">오늘 · 12월 20일 (일)</div><div class="pv-row"><div class="pv-bubble">원두가 떨어졌다.</div><span>07:30</span></div><div class="pv-row"><div class="pv-bubble">오늘은 일찍 자기.</div><span>21:40</span></div>`;
  const pvCard=`<div class="pv-card"><div class="pv-date"><b>20</b><small>일요일</small></div><div class="pv-col"><div class="pv-bubble wide">오늘은 일찍 자기.<span class="pv-time">21:40</span></div><div class="pv-bubble wide">원두가 떨어졌다.<span class="pv-time">07:30</span></div></div></div>`;
  const pvBig=`<div class="pv-bigdate"><b>20</b><span><strong>일요일</strong><small>12월 · 오늘</small></span></div><div class="pv-bubble wide"><small class="pv-time top">21:40</small>오늘은 일찍 자기.</div><div class="pv-bubble wide"><small class="pv-time top">07:30</small>원두가 떨어졌다.</div>`;
  const pvWrite=(fab)=>`<div class="pv-bubble blank" style="width:82%"></div><div class="pv-bubble blank" style="width:58%"></div>${fab?'<div class="mini-fab">+</div>':'<div class="pv-input"><span>+</span><i></i>'+ICONS.mic+'</div>'}`;
  page.innerHTML=`<div class="page-inner">${pageHead("설정")}
    <div class="group-label">돌아보기</div>
    <div class="group"><button class="row" id="goStats">${ICONS.chart}<span class="grow">통계</span><span class="new-badge">NEW</span><span class="chev">›</span></button></div>

    <div class="group-label">앱을 열지 않고 쓰기</div>
    <div class="group">
      <div class="row">${ICONS.phone}<span class="grow">홈·잠금 화면에서 쓰는 방법</span><span class="chev">›</span></div>
    </div>
    <p class="note">홈 화면에 추가하면 앱처럼 열 수 있어요.</p>

    <div class="group-label">디자인</div>
    <div class="group">
      <button class="row" id="themeRow"><span class="row-ic dark-ic">${ICONS.pie}</span><span class="grow">꾸미기<span class="sub">${(THEMES[s.theme]||THEMES.plain).label}</span></span><span class="theme-swatches">${["--bg","--card","--accent"].map(k=>`<i style="background:${(THEMES[s.theme]||THEMES.plain).light[k]}"></i>`).join("")}</span><span class="chev">›</span></button>
      <button class="row" id="profileRow"><span class="app-thumb">${mascotSVG()}</span><span class="grow">프로필 이미지<span class="sub">${s.profileImage?"내 이미지":"기본"}</span></span><span class="chev">›</span></button>
    </div>

    <div class="group-label">다크모드</div>
    <div class="group">
      ${[["off","사용 안 함",ICONS.sun],["device","기기 설정에 맞추기",ICONS.phone],["always","항상 다크",ICONS.moon]].map(([v,l,ic])=>`<button class="row" data-dark="${v}">${ic}<span class="grow">${l}</span>${s.dark===v?check:""}</button>`).join("")}
    </div>

    <div class="group-label">홈 디자인</div>
    <div class="group"><div class="choice-row scroll">
      ${choice("design","chat","채팅",pvChat)}
      ${choice("design","card","카드",pvCard)}
      ${choice("design","bigcard","큰 카드",pvBig)}
    </div></div>
    <div class="group solo"><div class="row">${ICONS.branch}<span class="grow">답글을 선으로 잇기</span>${tog("replyLine")}</div></div>

    <div class="group-label">정렬 순서</div>
    <div class="group">
      <button class="row" data-sort="desc"><span class="sort-nums"><b>20</b><span>19</span></span><span class="grow">새 일기를 위로</span>${!s.sortAsc?check:""}</button>
      <button class="row" data-sort="asc"><span class="sort-nums"><span>19</span><b>20</b></span><span class="grow">새 일기를 아래로</span>${s.sortAsc?check:""}</button>
    </div>

    <div class="group-label">쓰는 방법</div>
    <div class="group"><div class="choice-row">
      ${choice("writeMode","fab","+로 쓰기",pvWrite(true))}
      ${choice("writeMode","inline","아래 칸에 바로 쓰기",pvWrite(false))}
    </div></div>

    <div class="group-label">글꼴</div>
    <div class="group font-group"><div class="font-preview"><span id="fontPreview" style="font-size:${s.fontSize}px">원두가 떨어졌다.</span><span class="val" id="fontVal">${s.fontSize}pt</span></div>
    <div class="font-slider"><span class="a-small">A</span><input type="range" id="fontRange" min="12" max="19" step="1" value="${s.fontSize}"><span class="a-big">A</span></div>
    <button class="row" id="fontRow"><span class="grow">폰트<span class="sub">${s.fontFamily==="custom"&&s.customFont?esc(s.customFont.name):(FONTS[s.fontFamily]||FONTS.default).label}</span></span><span class="chev">›</span></button>
    <button class="row" id="fontUploadRow"><span class="grow">내 폰트 파일 올리기<span class="sub">woff2·woff·ttf·otf</span></span><span class="chev">›</span></button></div>

    <div class="group-label">언어</div>
    <div class="group"><div class="row">${ICONS.globe}<span class="grow">기기 설정과 같게</span><span class="chev">›</span></div></div>

    <div class="group-label">캘린더</div>
    <div class="group">
      <button class="row" data-week="0">${ICONS.cal}<span class="grow">일요일부터 시작</span>${s.weekStart===0?check:""}</button>
      <button class="row" data-week="1">${ICONS.cal}<span class="grow">월요일부터 시작</span>${s.weekStart===1?check:""}</button>
    </div>
    <div class="group solo"><div class="row"><span class="ghost-thumb">${mascotSVG()}</span><span class="grow">동그라미를 모몽가로</span>${tog("ghostDots")}</div></div>

    <div class="group-label">개인정보 보호</div>
    <div class="group">
      <div class="row">${ICONS.lock}<span class="grow">암호 잠금</span>${tog("pinEnabled")}</div>
      <button class="row" id="changePin">${ICONS.dots}<span class="grow">암호 변경</span><span class="chev">›</span></button>
    </div>

    <div class="group-label">동기화</div>
    <div class="group sync-group">
      <label class="note">이름</label>
      <input class="text-input" id="syncName" placeholder="예: haedo" value="${esc(config.name)}" autocomplete="off">
      <label class="note">GitHub 토큰</label>
      <input class="text-input" id="syncToken" type="password" placeholder="비공개 레포 하나에만 허용한 토큰" value="${esc(config.token)}" autocomplete="off">
      <p class="note">토큰은 이 기기에만 저장돼요. 같은 이름+토큰을 다른 기기에 넣으면 같은 일기를 봐요.</p>
      <button class="primary-btn" id="syncSave">저장하고 동기화</button>
      <button class="ghost-btn" id="syncNowBtn">지금 동기화${lastSyncAt?` · 마지막 ${fmtTime(lastSyncAt)}`:""}</button>
      ${config.name&&config.token?'<button class="ghost-btn danger" id="syncOff">동기화 연결 해제</button>':""}
    </div>

    <div class="group-label with-info">백업 <span class="info-ic">${ICONS.info}</span></div>
    <div class="group">
      <button class="row" id="backupExport">${ICONS.upload}<span class="grow">백업 내보내기</span></button>
      <button class="row" id="backupImport">${ICONS.download}<span class="grow">백업에서 복원</span><span class="chev">›</span></button>
    </div>

    <div class="group-label">저장 공간</div>
    <div class="group">
      <div class="row">${ICONS.db}<span class="grow">이 기기에서 사용 중</span><span class="val">${st.total}</span></div>
      <div class="row">${ICONS.expand}<span class="grow">미디어 용량</span></div>
      <div class="storage-detail">
        <div><span>사진</span><span>${st.photo}</span></div>
        <div><span>동영상</span><span>${st.video}</span></div>
        <div><span>음성 메모</span><span>0 B</span></div>
        <div><span>일기</span><span>${st.diary}</span></div>
      </div>
    </div>
    <p class="note">동영상은 추가할 때 압축해서 저장해요.</p>
    <p class="note" style="text-align:center;margin-top:18px">쉿일기 ${APP_VERSION}</p>
  </div>`;
  bindBack(page);showPage("settingsPage");
  const upd=(fn)=>{fn();markDirty();applySettings();renderSettings()};
  page.querySelectorAll("[data-toggle]").forEach(b=>b.onclick=async()=>{
    const key=b.dataset.toggle;
    if(key==="pinEnabled"&&!s.pinEnabled){
      const hash=await askPin("새 암호 4자리를 입력해줘");
      if(!hash)return;
      const again=await askPin("한 번 더 입력해줘");
      if(again!==hash)return toast("암호가 서로 달라.");
      upd(()=>{s.pinHash=hash;s.pinEnabled=true});toast("암호 잠금을 켰어.");return;
    }
    upd(()=>{s[key]=!s[key]});
  });
  page.querySelectorAll("[data-choice]").forEach(b=>b.onclick=()=>{const[g,v]=b.dataset.choice.split(":");upd(()=>{s[g]=v});renderHome(false)});
  page.querySelectorAll("[data-dark]").forEach(b=>b.onclick=()=>upd(()=>{s.dark=b.dataset.dark}));
  page.querySelectorAll("[data-sort]").forEach(b=>b.onclick=()=>upd(()=>{s.sortAsc=b.dataset.sort==="asc"}));
  page.querySelectorAll("[data-week]").forEach(b=>b.onclick=()=>upd(()=>{s.weekStart=Number(b.dataset.week)}));
  $("#fontRange").addEventListener("input",e=>{s.fontSize=Number(e.target.value);$("#fontVal").textContent=s.fontSize+"pt";$("#fontPreview").style.fontSize=s.fontSize+"px";applySettings()});
  $("#fontRange").addEventListener("change",()=>markDirty());
  $("#goStats").onclick=renderStats;
  $("#themeRow").onclick=()=>{
    const bd=document.createElement("div");bd.className="sheet-backdrop";
    bd.innerHTML=`<div class="sheet"><h2>꾸미기</h2><div class="group">${Object.entries(THEMES).map(([k,t])=>`<button class="row" data-theme-pick="${k}"><span class="theme-swatches big">${["--bg","--card","--pill","--accent"].map(v=>`<i style="background:${t.light[v]}"></i>`).join("")}</span><span class="grow">${t.label}</span>${s.theme===k?check:""}</button>`).join("")}</div></div>`;
    bd.querySelectorAll("[data-theme-pick]").forEach(b=>b.onclick=()=>{s.theme=b.dataset.themePick;markDirty();applySettings();renderHome(false);bd.remove();renderSettings();toast("꾸미기를 적용했어.")});
    bd.onclick=e=>{if(e.target===bd)bd.remove()};
    document.body.appendChild(bd);
  };
  $("#profileRow").onclick=()=>{
    openSheet(`<h2>프로필 이미지</h2>
      <div class="profile-preview">${mascotSVG()}</div>
      <button class="primary-btn" id="profilePick">사진 선택</button>
      ${s.profileImage?'<button class="ghost-btn" id="profileReset">기본 이미지로 되돌리기</button>':""}
      <button class="ghost-btn" id="profileCancel">취소</button>`,true);
    $("#profilePick").onclick=()=>{closeSheet();$("#profilePicker").click()};
    const rs=$("#profileReset");if(rs)rs.onclick=()=>{s.profileImage="";markDirty();applySettings();renderHome(false);closeSheet();renderSettings();toast("기본 이미지로 되돌렸어.")};
    $("#profileCancel").onclick=closeSheet;
  };
  $("#fontRow").onclick=()=>{
    const bd=document.createElement("div");bd.className="sheet-backdrop";
    const opts=Object.entries(FONTS).map(([k,f])=>`<button class="row" data-font-pick="${k}"><span class="grow" style="font-family:${f.stack.replace(/"/g,"&quot;")}">${f.label}<span class="sub">원두가 떨어졌다. 오늘은 일찍 자기.</span></span>${s.fontFamily===k?check:""}</button>`).join("");
    const customOpt=s.customFont?`<button class="row" data-font-pick="custom"><span class="grow" style="font-family:'ShhCustomFont',sans-serif">${esc(s.customFont.name)}<span class="sub">원두가 떨어졌다. 오늘은 일찍 자기.</span></span>${s.fontFamily==="custom"?check:""}</button>`:"";
    bd.innerHTML=`<div class="sheet"><h2>폰트</h2><div class="group">${opts}${customOpt}</div>${s.customFont?'<button class="ghost-btn danger" id="fontDelete">내 폰트 삭제</button>':""}</div>`;
    bd.querySelectorAll("[data-font-pick]").forEach(b=>b.onclick=()=>{s.fontFamily=b.dataset.fontPick;markDirty();applySettings();renderHome(false);bd.remove();renderSettings()});
    const del=$("#fontDelete",bd);if(del)del.onclick=()=>{s.customFont=null;if(s.fontFamily==="custom")s.fontFamily="default";customFontLoadedFor="";markDirty();applySettings();bd.remove();renderSettings();toast("폰트를 지웠어.")};
    bd.onclick=e=>{if(e.target===bd)bd.remove()};
    document.body.appendChild(bd);
  };
  $("#fontUploadRow").onclick=()=>$("#fontPicker").click();
  $("#changePin").onclick=async()=>{
    if(s.pinEnabled&&s.pinHash){const cur=await askPin("지금 암호를 입력해줘");if(cur!==s.pinHash)return toast("암호가 달라.")}
    const hash=await askPin("새 암호 4자리를 입력해줘");if(!hash)return;
    const again=await askPin("한 번 더 입력해줘");if(again!==hash)return toast("암호가 서로 달라.");
    upd(()=>{s.pinHash=hash;s.pinEnabled=true});toast("암호를 바꿨어.");
  };
  $("#syncSave").onclick=async()=>{
    config.name=$("#syncName").value.trim();config.token=$("#syncToken").value.trim();config.repoFullName="";
    saveConfig();
    if(!config.name||!config.token)return toast("이름과 토큰을 입력해줘.");
    dirty=true;saveLocal();
    const ok=await syncNow();
    if(ok)renderSettings();
  };
  $("#syncNowBtn").onclick=async()=>{if(await syncNow())renderSettings()};
  const off=$("#syncOff");if(off)off.onclick=()=>{config={name:"",token:"",repoFullName:"",branch:"main",folder:"shh-diary"};saveConfig();renderSettings();toast("동기화 연결을 해제했어. 일기는 이 기기에 남아 있어.")};
  $("#backupExport").onclick=()=>{
    const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=`shh-diary-backup-${dateKey(new Date())}.json`;a.click();
  };
  $("#backupImport").onclick=()=>$("#backupPicker").click();
}

/* GitHub sync — 이름+토큰, 토큰은 기기 localStorage에만 */
const isConfigured=()=>Boolean(config.name&&config.token);
function repoParts(){const full=config.repoFullName||(config.name.includes("/")?config.name.trim():"");const[owner,repo]=full.split("/");return{owner,repo}}
async function ensureRepo(){
  if(repoParts().owner&&repoParts().repo)return;
  const res=await fetch("https://api.github.com/user/repos?visibility=private&affiliation=owner&per_page=100",{headers:{Accept:"application/vnd.github+json",Authorization:`Bearer ${config.token.trim()}`,"X-GitHub-Api-Version":"2022-11-28"},cache:"no-store"});
  if(!res.ok)throw new Error(`GitHub 레포 확인 실패 (${res.status})`);
  const repos=await res.json();
  let candidates=Array.isArray(repos)?repos.filter(r=>r.private):[];
  if(candidates.length>1){const named=candidates.filter(r=>/diary|shh|data/i.test(r.name));if(named.length===1)candidates=named}
  if(candidates.length!==1)throw new Error("토큰을 일기 데이터 비공개 레포 하나에만 허용해줘.");
  config.repoFullName=candidates[0].full_name;config.branch=candidates[0].default_branch||"main";saveConfig();
}
const userFolder=()=>config.name.includes("/")?(config.folder||"shh-diary"):`${config.folder||"shh-diary"}/${config.name.trim()}`;
const dataPath=()=>`${userFolder()}/diary.json`;
const encodePath=p=>p.split("/").map(encodeURIComponent).join("/");
function utf8ToBase64(t){const b=new TextEncoder().encode(t);let s="";b.forEach(x=>s+=String.fromCharCode(x));return btoa(s)}
function base64ToUtf8(b64){const bin=atob(b64.replace(/\s/g,""));return new TextDecoder().decode(Uint8Array.from(bin,c=>c.charCodeAt(0)))}
async function githubRequest(path,options={}){
  await ensureRepo();const{owner,repo}=repoParts();
  const res=await fetch(`https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${encodePath(path)}${options.query||""}`,{
    method:options.method||"GET",
    headers:{Accept:"application/vnd.github+json",Authorization:`Bearer ${config.token.trim()}`,"X-GitHub-Api-Version":"2022-11-28",...(options.body?{"Content-Type":"application/json"}:{})},
    body:options.body?JSON.stringify(options.body):undefined,cache:"no-store"});
  if(res.status===404&&options.allow404)return null;
  if(!res.ok){let detail="";try{detail=(await res.json()).message||""}catch{}throw new Error(detail||`GitHub 요청 실패 (${res.status})`)}
  return res.status===204?null:res.json();
}
async function fetchBlobBase64(sha){
  await ensureRepo();const{owner,repo}=repoParts();
  const res=await fetch(`https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/git/blobs/${encodeURIComponent(sha)}`,{headers:{Accept:"application/vnd.github+json",Authorization:`Bearer ${config.token.trim()}`,"X-GitHub-Api-Version":"2022-11-28"},cache:"no-store"});
  if(!res.ok)throw new Error(`GitHub 파일 불러오기 실패 (${res.status})`);
  return (await res.json()).content||"";
}
async function fetchRemoteData(){
  const file=await githubRequest(dataPath(),{query:`?ref=${encodeURIComponent(config.branch||"main")}`,allow404:true});
  if(!file)return{data:null,sha:""};
  const content=file.content||await fetchBlobBase64(file.sha);
  return{data:normalizeData(JSON.parse(base64ToUtf8(content))),sha:file.sha};
}
function mergeData(local,remote){
  if(!remote)return local;
  const deleted={...(remote.deleted||{}),...(local.deleted||{})};
  const localMedia=new Map();
  local.entries.forEach(e=>(e.media||[]).forEach(m=>{if(m.dataUrl)localMedia.set(m.id,m.dataUrl)}));
  const byId=new Map();
  for(const e of[...remote.entries,...local.entries]){
    const ex=byId.get(e.id);
    if(!ex||e.updatedAt>ex.updatedAt)byId.set(e.id,JSON.parse(JSON.stringify(e)));
  }
  const entries=[...byId.values()].filter(e=>{const d=deleted[e.id];return!d||e.updatedAt>d})
    .map(e=>{e.media=(e.media||[]).map(m=>localMedia.has(m.id)&&!m.dataUrl?{...m,dataUrl:localMedia.get(m.id)}:m);return e})
    .sort((a,b)=>new Date(a.createdAt)-new Date(b.createdAt));
  return normalizeData({version:1,updatedAt:new Date().toISOString(),entries,deleted,settings:{...remote.settings,...local.settings}});
}
async function uploadMedia(){
  for(const e of data.entries)for(const m of e.media||[]){
    if(!m.dataUrl||m.path)continue;
    const ext=(m.mime||"image/jpeg").split("/")[1]||"bin";
    const path=`${userFolder()}/media/${m.id}.${ext}`;
    const existing=await githubRequest(path,{query:`?ref=${encodeURIComponent(config.branch||"main")}`,allow404:true});
    if(!existing)await githubRequest(path,{method:"PUT",body:{message:`diary media ${m.id}`,content:m.dataUrl.split(",")[1],branch:config.branch||"main"}});
    m.path=path;
  }
}
async function fetchMedia(m){
  if(!isConfigured()||mediaURLCache.has(m.id))return;
  try{
    const file=await githubRequest(m.path,{query:`?ref=${encodeURIComponent(config.branch||"main")}`,allow404:true});
    if(!file)return;
    const b64=file.content||await fetchBlobBase64(file.sha);
    const bin=atob(b64.replace(/\s/g,""));const bytes=Uint8Array.from(bin,c=>c.charCodeAt(0));
    mediaURLCache.set(m.id,URL.createObjectURL(new Blob([bytes],{type:m.mime||"image/jpeg"})));
    renderHome(false);
  }catch{}
}
async function pullRemote(quiet=false){
  if(!isConfigured()||syncing)return false;syncing=true;
  try{
    const remote=await fetchRemoteData();
    if(remote.data){data=mergeData(data,remote.data);remoteSha=remote.sha;applySettings();renderHome(false)}
    lastSyncAt=new Date().toISOString();saveLocal();
    if(!quiet)toast("최신 기록을 불러왔어.");
    return true;
  }catch(err){if(!quiet)toast(err.message);return false}
  finally{syncing=false}
}
async function pushRemote(quiet=false){
  if(!isConfigured()||syncing)return false;syncing=true;
  try{
    const remote=await fetchRemoteData();
    if(remote.data){data=mergeData(data,remote.data);remoteSha=remote.sha}
    await uploadMedia();
    data.updatedAt=new Date().toISOString();
    const remoteCopy=JSON.parse(JSON.stringify(data));
    remoteCopy.entries.forEach(e=>(e.media||[]).forEach(m=>{if(m.path)delete m.dataUrl}));
    const body={message:`diary: update ${new Date().toISOString()}`,content:utf8ToBase64(JSON.stringify(remoteCopy,null,2)),branch:config.branch||"main"};
    if(remoteSha)body.sha=remoteSha;
    const result=await githubRequest(dataPath(),{method:"PUT",body});
    remoteSha=result.content.sha;dirty=false;lastSyncAt=new Date().toISOString();saveLocal();renderHome(false);
    if(!quiet)toast("GitHub에 동기화했어.");
    return true;
  }catch(err){dirty=true;saveLocal();if(!quiet)toast(err.message);return false}
  finally{syncing=false}
}
async function syncNow(){
  if(!isConfigured()){toast("설정에서 이름과 토큰을 먼저 입력해줘.");return false}
  return dirty?pushRemote():pullRemote();
}
let pushTimer;function schedulePush(){if(!isConfigured())return;clearTimeout(pushTimer);pushTimer=setTimeout(()=>pushRemote(true),2500)}

/* init */
function safeStep(fn){try{fn()}catch(e){console.error(e)}}
function init(){
  window.__shhReady=true;clearTimeout(window.__shhBoot);
  safeStep(()=>{$("#homeMascot").innerHTML=mascotSVG()});
  safeStep(()=>{$("#searchBtn").innerHTML=ICONS.search});
  safeStep(()=>{$("#settingsBtn").innerHTML=ICONS.gear});
  safeStep(()=>{$("#micBtn").innerHTML=ICONS.mic});
  safeStep(applySettings);safeStep(()=>renderHome());safeStep(setupLock);
  $("#datePill").onclick=()=>{calCursor=new Date();calCursor.setDate(1);calSelected=dateKey(new Date());renderCalendar()};
  $("#searchBtn").onclick=()=>renderSearch("");
  $("#settingsBtn").onclick=renderSettings;
  $("#plusBtn").onclick=openPlusMenu;
  $("#sendBtn").onclick=submitInput;
  $("#input").addEventListener("input",autoGrow);
  $("#input").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey&&!e.isComposing){e.preventDefault();submitInput()}});
  $("#fab").onclick=()=>{
    openSheet(`<h2>일기 쓰기</h2><textarea id="fabInput" class="text-input" rows="5" placeholder="일기 입력"></textarea>
      <button class="primary-btn" id="fabSave">저장</button><button class="ghost-btn" id="fabPhoto">사진·영상 첨부</button>`,true);
    $("#fabInput").focus();
    $("#fabSave").onclick=()=>{const v=$("#fabInput").value.trim();if(v){closeSheet();addEntry(v)}};
    $("#fabPhoto").onclick=()=>{closeSheet();$("#filePicker").click()};
  };
  $("#filePicker").addEventListener("change",e=>{attachFiles(e.target.files);e.target.value=""});
  $("#cameraPicker").addEventListener("change",e=>{attachFiles(e.target.files);e.target.value=""});
  $("#videoPicker").addEventListener("change",e=>{attachFiles(e.target.files);e.target.value=""});
  $("#profilePicker").addEventListener("change",async e=>{
    const f=e.target.files[0];e.target.value="";if(!f)return;
    try{
      const url=URL.createObjectURL(f);const img=new Image();
      await new Promise((res,rej)=>{img.onload=res;img.onerror=rej;img.src=url});
      const side=Math.min(img.width,img.height),c=document.createElement("canvas");c.width=c.height=512;
      c.getContext("2d").drawImage(img,(img.width-side)/2,(img.height-side)/2,side,side,0,0,512,512);
      URL.revokeObjectURL(url);
      settings().profileImage=c.toDataURL("image/jpeg",.88);
      markDirty();applySettings();renderHome(false);
      if(!$("#settingsPage").classList.contains("hidden"))renderSettings();
      toast("프로필 이미지를 바꿨어.");
    }catch{toast("이미지를 읽지 못했어.")}
  });
  $("#fontPicker").addEventListener("change",e=>{
    const f=e.target.files[0];e.target.value="";if(!f)return;
    if(f.size>2500000)return toast("폰트 파일이 너무 커. 2.5MB 이하로 올려줘.");
    const r=new FileReader();
    r.onload=()=>{
      settings().customFont={name:f.name.replace(/\.(woff2?|ttf|otf)$/i,""),dataUrl:r.result};
      settings().fontFamily="custom";customFontLoadedFor="";
      markDirty();applySettings();renderHome(false);
      if(!$("#settingsPage").classList.contains("hidden"))renderSettings();
      toast("폰트를 적용했어.");
    };
    r.onerror=()=>toast("폰트 파일을 읽지 못했어.");
    r.readAsDataURL(f);
  });
  $("#backupPicker").addEventListener("change",async e=>{
    const f=e.target.files[0];e.target.value="";if(!f)return;
    try{const imported=normalizeData(JSON.parse(await f.text()));data=mergeData(data,imported);markDirty();applySettings();renderHome();toast("백업을 복원했어.")}
    catch{toast("백업 파일을 읽지 못했어.")}
  });
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){$("#micBtn").classList.add("off");$("#micBtn").title="이 브라우저는 음성 입력을 지원하지 않아"}
  $("#micBtn").onclick=()=>{
    if(!SR)return toast("이 브라우저는 음성 입력을 지원하지 않아.");
    const rec=new SR();rec.lang="ko-KR";rec.interimResults=true;
    $("#micBtn").classList.add("listening");
    rec.onresult=e=>{const text=[...e.results].map(r=>r[0].transcript).join("");$("#input").value=text;autoGrow()};
    rec.onend=()=>$("#micBtn").classList.remove("listening");
    rec.onerror=()=>{$("#micBtn").classList.remove("listening");toast("음성을 듣지 못했어.")};
    rec.start();
  };
  document.addEventListener("click",e=>{if(!e.target.closest("#plusMenu")&&!e.target.closest("#plusBtn"))$("#plusMenu").classList.add("hidden")});
  matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change",applySettings);
  if(isConfigured())pullRemote(true);
  if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(r=>r.update()).catch(()=>{});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
if("serviceWorker"in navigator){
  // 이미 옛 서비스워커가 제어 중이었다면 새 버전 활성화 시 1회 자동 새로고침.
  // 첫 설치(제어자 없음) 때는 새로고침하지 않음.
  const hadController=!!navigator.serviceWorker.controller;
  let reloaded=false;
  navigator.serviceWorker.addEventListener("controllerchange",()=>{
    if(reloaded||!hadController)return;
    reloaded=true;location.reload();
  });
}
