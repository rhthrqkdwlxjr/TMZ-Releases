'use strict';
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const svg=(body)=>'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+body+'</svg>';
const I={
 right:svg('<path d="M4 12h16m-6-6 6 6-6 6"/>'),
 next:svg('<path d="m9 5 7 7-7 7"/>'),
 search:svg('<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>'),
 book:svg('<path d="M12 6q-4-3-10-2v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15"/>'),
 menu:svg('<path d="M3 5h18M3 12h18M3 19h18"/>'),
 close:svg('<path d="M5 5l14 14M5 19 19 5"/>'),
 news:svg('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h4"/>'),
 help:svg('<path d="M12 2 2 7v5q1 6 10 10 9-4 10-10V7zM12 7v5m0 4v.2"/>'),
 control:svg('<path d="M4 8h4m4 0h8M4 16h8m4 0h4"/><circle cx="10" cy="8" r="2"/><circle cx="14" cy="16" r="2"/>'),
 profile:svg('<circle cx="12" cy="7" r="4"/><path d="M4 21v-2q1-5 8-5t8 5v2"/>'),
};
const cafe='<a class="cafe" href="https://cafe.naver.com/pigstarport" target="_blank" rel="noopener noreferrer"><strong>돼지비행장</strong><img src="media/chzzk.png" width="18" height="18" alt="치지직"> 비행돼지 팬카페 <span aria-hidden="true">↗</span></a>';
const sections={home:'홈',install:'설치 가이드',mods:'모드 관리',profiles:'프로필과 난이도',play:'캠페인',up:'강화 도감',mut:'돌연변이원',notes:'패치노트',help:'문제 해결'};
const cards=[['install','설치와 첫 실행','게임 폴더 선택부터 실행 확인까지'],['play','캠페인 가이드','생존 게임 설정과 포인트 투자'],['up','강화 도감','아군 강화 233종 · 좀비 강화 49종'],['mut','돌연변이원','33가지 효과와 중첩별 수치']];
const nums=n=>Number(n).toLocaleString('ko-KR',{maximumFractionDigits:4});
const clean=s=>String(s).toLowerCase().replace(/[\s·()[\]]/g,'');
const match=(s,q)=>clean(s).includes(clean(q));
const menuHTML=keys=>keys.map(k=>'<a href="#'+k+'">'+sections[k]+'</a>').join('');
const nav=$('#nav'),main=$('main'),popup=$('#popup'),finder=$('#searchBox'),menu=$('#menu');
nav.innerHTML=menuHTML(['home','install','mods','profiles','play','up','mut','notes','help']);
$('#find').insertAdjacentHTML('afterbegin',I.search);
$('#querybar').insertAdjacentHTML('afterbegin',I.search);
function openMenu(v){nav.classList.toggle('open',v);menu.setAttribute('aria-expanded',String(v));menu.setAttribute('aria-label',v?'메뉴 닫기':'메뉴 열기');menu.innerHTML=v?I.close:I.menu;}
openMenu(false);
menu.onclick=()=>openMenu(!nav.classList.contains('open'));
$('#top').onclick=()=>window.scrollTo(0,0);

function home(){
return `<section class="hero"><div class="bound">
<div class="eyebrow">THEY ARE BILLIONS <i></i> MOD GUIDE</div>
<h1><b>TMZ</b> 생존 가이드</h1>
<p>모드 설치부터 캠페인 성장, 돌연변이원 공략까지<br>생존 게임에 필요한 정보를 한곳에서 확인하세요.</p>
<div class="actions"><a class="primary" href="#install">${I.book}설치 가이드</a><a class="secondary" href="#play">캠페인 알아보기 ${I.right}</a></div>
</div></section>
<div class="cafeBar"><div class="bound"><span>${I.help}<b>팬메이드 모드</b> <em></em> 설치 파일은 돼지비행장 카페에서만 배포합니다.</span>${cafe}</div></div><div class="bound index">
<div class="sectionbar"><h2>빠른 가이드</h2><button data-toc>전체 목차 ${I.next}</button></div>
<div class="cards">${cards.map(([link,title,copy],i)=>`<a href="#${link}"><div class="photo scene${i}"></div><div class="cardcopy"><h3>${title}${I.right}</h3><p>${copy}</p></div></a>`).join('')}</div>
<div class="columns">
<section><div class="sectionbar"><h2>패치노트</h2><a href="#notes">전체 보기 ${I.next}</a></div>
${NOTES.slice(0,3).map(([date,time,title],i)=>`<a class="news" href="#notes/${i}"><time>${date}</time><b>${title}</b>${i===0?'<small>미리보기</small>':''}${I.next}</a>`).join('')}</section>
<section><div class="sectionbar"><h2>문제 해결</h2><a href="#help">도움말 ${I.next}</a></div><div class="support">
<form data-lookup>${I.search}<input type="search" placeholder="오류 번호 또는 증상 검색" aria-label="오류 번호 또는 증상" required><button>검색</button></form>
<div class="tags"><a href="#help/error-20014">20014</a><a href="#help/3">설치 오류</a><a href="#help/5">모드 충돌</a><a href="#help/7">로그 보내기</a></div>
</div></section></div></div>`;
}
function title(key,sub='',name=sections[key]){
return `<div class="pagehead"><div class="path"><a href="#home">홈</a> ${I.next} ${sections[key]}</div><h1>${name}</h1>${sub?'<p>'+sub+'</p>':''}</div>`;
}
const status=msg=>'<p class="empty">'+msg+'</p>';
const searchfield=(label,id)=>`<label class="input">${I.search}<input type="search" placeholder="${label}" aria-label="${label}" id="${id}" autocomplete="off"></label>`;
const choices=(opts,current)=>opts.map(x=>'<option '+(x===current?'selected':'')+'>'+esc(x)+'</option>').join('');
const chips=(opts,selected,k)=>opts.map(o=>'<button class="chip" data-'+k+'="'+esc(o)+'" aria-pressed="'+(selected===o)+'">'+esc(o)+'</button>').join('');
function toc(){
show('전체 목차',`<div class="menuitems">${Object.entries(sections).slice(1).map(([k,v])=>`<a href="#${k}">${v}${I.right}</a>`).join('')}</div>`);
}
function notes(n){
return title('notes','현재 미리보기의 변경점과 지난 버전의 기록입니다.')+NOTES.map(([date,time,subject,items],i)=>`
<details class="note" ${+n===i?'open':''} id="note${i}"><summary><time>2026.${date} ${time}</time><b>${esc(subject)}</b>${i<2?'<small>미리보기</small>':''}${I.next}</summary>
<div>${items.map(s=>'<p>'+esc(s)+'</p>').join('')}</div></details>`).join('');
}

function guide(k,section){
 let navlinks='',body='';
 for (const p of GUIDE[k]){
  navlinks+='<a class="'+(p.id===section?'selected':'')+'" href="#'+k+'/'+p.id+'">'+esc(p.title.replace(/^\d+\. /,''))+'</a>';
  body+='<section id="'+k+'-'+p.id+'"><h2>'+esc(p.title)+'</h2>'+p.body+'</section>';
 }
 const related={install:['mods','play'],profiles:['play','up'],play:['profiles','mut'],mods:['install','help'],help:['install','mods']};
 return title(k,'',k==='play'?'생존 게임과 캠페인':sections[k])+
 `<div class="reader"><aside><div><h3>이 페이지에서</h3>${k==='help'?'<a href="#help/lookup">오류 번호 찾기</a>':''}${navlinks}</div></aside>
 <article>${k==='help'?'<div id="lookup"><h2>오류 번호 찾기</h2>'+searchfield('예: 20014, 모드 충돌','errorQuery')+'<div id="diagnosis"></div></div>':''}
 ${k==='install'?'<div class="hint"><b>설치 파일 받기</b> &nbsp; TMZ는 팬메이드 모드입니다. 설치 파일은 돼지비행장 카페에서만 배포합니다.<br>'+cafe+'</div>':''}
 ${body}<div class="tags">${menuHTML(related[k])}</div></article></div>`;
}
function errorList(){
 let q=$('#errorQuery').value.trim().replace(/^\[(\d+)\]$/,'$1');
 const items=ERRORS.filter(e=>match(e.code+e.title+e.action,q));
 $('#diagnosis').innerHTML=items.length?(!q?'<p class="muted">번호가 없다면 아래에서 증상을 찾아보세요.</p>':'')+
 '<div class="codes">'+items.map(e=>`<details ${q&&items.length<=3?'open':''}><summary><code>${e.code}</code> ${esc(e.title)}${I.next}</summary><p>${esc(e.action)}</p></details>`).join('')+'</div>':status('일치하는 번호가 없습니다. 아래에서 문제 상황에 맞는 절차를 확인하세요.');
}
const uf={cat:'전체',group:'모든 분류',q:''};
const cats=['전체','경제','유닛','건물','방어타워','특수 능력','좀비 강화'];
const allUp=UPGRADES.slice().sort((a,b)=>cats.indexOf(a.category)-cats.indexOf(b.category));
const upName=u=>u.name.startsWith(u.group)?u.name:u.group+' · '+u.name;
function upgrades(){
 return title('up','기본 프리셋 기준입니다. 항목을 열면 원본과 1레벨, 최대 레벨의 수치를 비교할 수 있습니다.')+
 '<div class="filters">'+searchfield('이름 또는 효과 검색','uq')+'<select id="group" aria-label="세부 분류"></select></div><div id="cat" class="chips"></div><div id="ulist"></div>';
}
function uFilter(){
 $('#cat').innerHTML=chips(cats,uf.cat,'cat');
 const rows=allUp.filter(x=>x.category===uf.cat||uf.cat==='전체');
 $('#group').innerHTML=choices(['모든 분류',...new Set(rows.map(x=>x.group))],uf.group);
 const items=rows.filter(x=>(uf.group==='모든 분류'||uf.group===x.group)&&match(x.side+x.category+upName(x)+x.description,uf.q));
 $('#ulist').innerHTML='<p class="subcount">검색 결과 <b>'+items.length+'</b> / '+allUp.length+'개</p>'+(!items.length?status('검색어를 줄이거나 다른 분류를 선택해 보세요.'):
 '<div class="ugrow thead"><span>강화 항목</span><span>레벨당</span><span>비용</span><span>최대 레벨</span></div>'+items.map(u=>`<button data-up="${esc(u.key)}" class="ugrow"><span><em>${esc(u.group)}</em>${esc(u.name)}${u.enabled?'':' <small>기본 꺼짐</small>'}</span><span>${esc(u.value)}</span><span>${u.cost}P</span><span>${u.max}</span>${I.next}</button>`).join(''));
}

function upDetail(u){
 const parent=UPGRADES.find(x=>x.key===u.requires);
 show(upName(u),`<div class="chips"><small>${u.cost}P / 단계</small><small>최대 ${u.max}레벨</small><small>누적 ${esc(u.total)}</small>${!u.enabled?'<small>기본 꺼짐</small>':''}</div>
 <p>${esc(u.description)}</p>
 ${parent?'<button class="link" data-up="'+esc(parent.key)+'">먼저 해금 : '+esc(upName(parent))+' →</button>':''}
 ${u.pig?'<p>흑돼지 리소스가 필요합니다.</p>':''}
 ${u.rows.length?`<table><thead><tr><th>대상</th><th>원본</th><th>1레벨</th><th>최대</th></tr></thead><tbody>
 ${u.rows.map(r=>'<tr>'+[r.label,r.base,r.first,r.max].map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')}</tbody></table>`:''}`);
}
const mf={cat:'전체',q:''};
function mutations(){
 return title('mut','랜덤 또는 직접 투자로 한 판의 규칙을 바꿉니다. 각 항목의 P는 투자량이며, 강화 포인트와 별개입니다.')+
 `<div class="xp"><label>투자량 <output id="budget"></output><input id="p" aria-label="돌연변이원 투자량" type="range" min="0" max="20" value="3"></label>
 <select id="diff" aria-label="프로필 난이도"><option value="1">찍먹 · 쉬움 · 보통</option><option value="2">고난</option><option value="4">불지옥</option></select>
 <div>랜덤 <b id="rx"></b></div><div>직접 투자 <b id="mx"></b></div></div><p class="muted">돌연변이원으로 바뀌는 경험치 배율입니다. 직접 투자는 랜덤의 추가분만 절반으로 적용합니다.</p>
 <div class="filters">${searchfield('이름 또는 효과 검색','mq')}<div class="chips" id="mcat"></div></div><div id="mlist"></div>`;
}
function xp(){
 const p=+$('#p').value,d=+$('#diff').value,entry=MUTATION_XP[p];
 $('#budget').textContent=p+'P';
 $('#rx').textContent='× '+nums(1+(entry.random-1)*d);
 $('#mx').textContent='× '+nums(1+(entry.manual-1)*d);
}
const icon=m=>'<i class="muticon" style="background-position:'+m.icon%6*20+'% '+Math.floor(m.icon/6)*20+'%"></i>';
function mFilter(){
 $('#mcat').innerHTML=chips(['전체','중첩 가능','1P','2P','3P'],mf.cat,'mc');
 const items=MUTATIONS.filter(m=>match(m.name+m.description,mf.q)&&(mf.cat==='전체'||(mf.cat==='중첩 가능'?m.max>1:m.cost+'P'===mf.cat)));
 $('#mlist').innerHTML='<p class="subcount">검색 결과 <b>'+items.length+'</b> / '+MUTATIONS.length+'개</p><div class="mgrid">'+items.map(m=>`<button class="mcard" data-mut="${m.icon}">${icon(m)}<strong>${esc(m.name)}</strong><span>${m.cost}P${m.max>1?' · 최대 '+m.max+'중첩':''}</span><p>${esc(m.description)}</p>${I.next}</button>`).join('')+'</div>'+(!items.length?status('조건에 맞는 돌연변이원이 없습니다.'): '');
}

function mDetail(m){
 show(m.name,'<div class="effect">'+icon(m)+'<p>'+esc(m.description)+'</p></div>'+
 m.ranks.map((s,i)=>`<div class="rank"><small>${i+1}중첩 · 총 ${(i+1)*m.cost}P</small><p>${esc(s)}</p></div>`).join(''));
}
function show(label,body,large=false){
 popup.className=large?'large':'';
 popup.innerHTML='<div class="pophead"><h2 id="popTitle">'+esc(label)+'</h2><button aria-label="닫기" data-close>'+I.close+'</button></div><div class="popbody">'+body+'</div>';
 if(!popup.open)popup.showModal();
 popup.scrollTop=0;
}
const textOnly=s=>s.replace(/<[^>]*>/g,' ').replaceAll('&amp;','&');
const searchData=[...Object.entries(GUIDE).flatMap(([k,parts])=>parts.map(p=>[p.title,sections[k],textOnly(p.body),'href="#'+k+'/'+p.id+'"'])),
 ...MUTATIONS.map(m=>[m.name,'돌연변이원',m.description,'data-mut="'+m.icon+'"']),
 ...allUp.map(u=>[upName(u),u.category,u.description,'data-up="'+esc(u.key)+'"']),
 ...ERRORS.map(e=>[e.code+' · '+e.title,'문제 해결',e.action,'href="#help/error-'+e.code+'"']),
 ...NOTES.map((n,i)=>[n[2],'패치노트',n[3].join(' '),'href="#notes/'+i+'"'])];
function results(){
 const q=$('#query').value.trim();
 if(!q){$('#matches').innerHTML='<h3>바로가기</h3><div class="tags">'+menuHTML(['install','play','up','mut','help'])+'</div><h3>추천 검색어</h3><div class="tags">'+['주거지 금 수입','연쇄 번개 화살','마트료시카','20014'].map(q=>'<button data-quick="'+q+'">'+q+'</button>').join('')+'</div>';return}
 const hits=searchData.map(row=>[row,clean(row[0])===clean(q)?4:match(row[0],q)?3:match(row[1],q)?2:match(row[2],q)?1:0]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]);
 $('#matches').innerHTML=hits.length?'<h3>'+hits.length+'개 결과</h3>'+hits.map(([[name,group,,attr]])=>{
  const tag=attr.startsWith('href')?'a':'button';
  return '<'+tag+' class="hit" '+attr+'><span>'+esc(group)+'</span><b>'+esc(name)+'</b>'+I.next+'</'+tag+'>';
 }).join(''):status('일치하는 결과가 없습니다. 검색어를 줄여 보세요.');
}
function search(){
 if(popup.open||finder.open)return;
 openMenu(false);$('#query').value='';results();finder.showModal();$('#query').focus();
}
$('#query').oninput=results;
$('#query').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('#matches .hit')?.click()};
$('#find').onclick=search;
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')openMenu(false);
 if(!e.isComposing&&((e.key==='/'&&!e.ctrlKey&&!e.altKey&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))||(e.ctrlKey&&e.key==='k'))){e.preventDefault();search()}
});
for(const box of [popup,finder])box.addEventListener('click',e=>{
 if(e.target===box){const r=box.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close()}
});

function render(){
 const [key,arg='']=location.hash.slice(1).split('/');
 const k=Object.hasOwn(sections,key)?key:'home';
 for(const d of [popup,finder])if(d.open)d.close();
 openMenu(false);
 nav.querySelectorAll('a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+k?'page':'false'));
 document.title=k==='home'?'TMZ 생존 가이드':sections[k]+' · TMZ 생존 가이드';
 main.innerHTML=k==='home'?home():'<div class="bound page">'+(k==='mut'?mutations():k==='up'?upgrades():k==='notes'?notes(arg):guide(k,arg))+'</div>';
 let target=arg&&(arg.startsWith('pic-')||/^\d+$/.test(arg))?document.getElementById((k==='notes'?'note':k+'-')+arg):null;
 if(k==='help'&&arg==='lookup')target=$('#lookup'); if(k==='up'){
  $('#uq').value=uf.q;$('#uq').oninput=e=>{uf.q=e.target.value;uFilter()};
  $('#group').onchange=e=>{uf.group=e.target.value;uFilter()};uFilter();
 }else if(k==='mut'){
  $('#mq').value=mf.q;$('#mq').oninput=e=>{mf.q=e.target.value;mFilter()};
  $('#p').oninput=$('#diff').onchange=xp;xp();mFilter();
 }else if(k==='help'){
  if(arg.startsWith('error-')){try{$('#errorQuery').value=decodeURIComponent(arg.slice(6))}catch{$('#errorQuery').value=''}target=$('#lookup')}
  $('#errorQuery').oninput=errorList;errorList();
 }
 main.focus({preventScroll:true});
 if(target)target.scrollIntoView();else window.scrollTo(0,0);
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a,button');if(!a)return;
 const d=a.dataset;
 if(a.hasAttribute('data-close')){a.closest('dialog').close();return}
 if(d.quick){$('#query').value=d.quick;results();$('#query').focus()}
 if(d.cat){uf.cat=d.cat;uf.group='모든 분류';uFilter()}
 if(d.mc){mf.cat=d.mc;mFilter()}
 if(d.up)upDetail(UPGRADES.find(u=>u.key===d.up));
 if(d.mut)mDetail(MUTATIONS.find(m=>m.icon===+d.mut));
 if('toc' in d)toc();
 if(a.tagName!=='A')return;if(a.matches('.skip')){e.preventDefault();main.focus();return;}
 if(a.getAttribute('href').startsWith('shots/')){
  e.preventDefault();const desc=a.querySelector('img')?.alt||a.textContent;
  show(desc,'<a href="'+esc(a.getAttribute('href'))+'" target="_blank" rel="noopener" title="원본 크기로 열기"><img src="'+esc(a.getAttribute('href'))+'" alt="'+esc(desc)+'"></a>',true);
 }else if(a.hash&&a.hash===location.hash){e.preventDefault();render()}
});
document.addEventListener('submit',e=>{
 if(e.target.matches('[data-lookup]')){e.preventDefault();location.hash='help/error-'+encodeURIComponent(e.target.querySelector('input').value.trim().slice(0,90))}
});
window.onhashchange=render;
render();

