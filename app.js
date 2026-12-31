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
const tmzDownload='<a class="tmzDownload" href="https://cafe.naver.com/pigstarport/7061" target="_blank" rel="noopener noreferrer">TMZ 다운로드 <span aria-hidden="true">↗</span></a>';
const sections={home:'홈',intro:'모드 소개',install:'설치 가이드',mods:'모드 관리',comfort:'편의 모드',profiles:'프로필과 난이도',play:'캠페인',mayors:'시장 도감',up:'강화 도감',mut:'돌연변이원',notes:'패치노트',help:'문제 해결'};
const cards=[['install','설치와 첫 실행','게임 폴더 선택부터 실행 확인까지'],['play','캠페인 가이드','생존 게임 설정과 포인트 투자'],['up','강화 도감',`아군 강화 ${UPGRADES.filter(x=>x.side==='강화').length}종 · 좀비 강화 ${UPGRADES.filter(x=>x.side!=='강화').length}종`],['mut','돌연변이원',`${MUTATIONS.length}가지 효과와 중첩별 수치`]];
const nums=n=>Number(n).toLocaleString('ko-KR',{maximumFractionDigits:4});
const clean=s=>String(s).toLowerCase().replace(/[\s·()[\]]/g,'');
const match=(s,q)=>clean(s).includes(clean(q));
const menuHTML=keys=>keys.map(k=>'<a href="#'+k+'">'+sections[k]+'</a>').join('');
const nav=$('#nav'),main=$('main'),popup=$('#popup'),finder=$('#searchBox'),menu=$('#menu');
nav.innerHTML=menuHTML(Object.keys(sections));
$('#find').insertAdjacentHTML('afterbegin',I.search);
$('#querybar').insertAdjacentHTML('afterbegin',I.search);
function openMenu(v){nav.classList.toggle('open',v);menu.setAttribute('aria-expanded',String(v));menu.setAttribute('aria-label',v?'메뉴 닫기':'메뉴 열기');menu.innerHTML=v?I.close:I.menu;}
openMenu(false);
menu.onclick=()=>openMenu(!nav.classList.contains('open'));
$('#top').onclick=()=>window.scrollTo(0,0);

function home(){
return `<section class="hero"><div class="bound">
<div class="eyebrow"><span lang="en">The More Zombies</span> <i></i> 더 많은 좀비</div>
<h1><b>TMZ</b> 생존 가이드</h1>
<p>패배가 더 이상 허무하지 않도록...</p>
<div class="actions"><a class="primary" href="#install">${I.book}설치 가이드</a><a class="secondary" href="#intro">모드 소개 ${I.right}</a></div>
</div></section>
<div class="cafeBar"><div class="bound"><span><img src="media/mark.svg" width="21" height="21" alt=""><b>팬메이드 모드</b> <em></em> 돼지비행장 · 비행돼지 팬카페</span><div class="downloadLinks">${tmzDownload}<a href="#comfort">편의 모드 모음집</a></div></div></div><div class="bound index">
<div class="sectionbar"><h2>빠른 가이드</h2><button data-toc>전체 목차 ${I.next}</button></div>
<div class="cards">${cards.map(([link,title,copy],i)=>`<a href="#${link}"><div class="photo scene${i}"></div><div class="cardcopy"><h3>${title}${I.right}</h3><p>${copy}</p></div></a>`).join('')}</div>
<div class="columns">
<section><div class="sectionbar"><h2>패치노트</h2><a href="#notes">전체 보기 ${I.next}</a></div>
${dayPosts.slice(0,3).map(post=>`<a class="news release-link" href="#notes/${post.id}"><span><small>${esc(post.build)}</small><b>${esc(post.title)}</b></span>${I.next}</a>`).join('')}</section>
<section><div class="sectionbar"><h2>문제 해결</h2><a href="#help">도움말 ${I.next}</a></div><div class="support">
<form data-lookup>${I.search}<input type="search" placeholder="오류 번호 또는 증상 검색" aria-label="오류 번호 또는 증상" required><button>검색</button></form>
<div class="tags"><a href="#help/error-20014">20014</a><a href="#help/3">설치 오류</a><a href="#help/5">모드 충돌</a><a href="#help/7">로그 보내기</a></div>
</div></section></div></div>`;
}
function title(key,sub='',name=sections[key]){
return `<div class="pagehead"><div class="path"><a href="#home">홈</a> ${I.next} ${key==='notes'&&sub?'<a href="#notes">패치노트 목록</a>':sections[key]}</div><h1>${name}</h1>${sub?'<p>'+sub+'</p>':''}</div>`;
}
const status=msg=>'<p class="empty">'+msg+'</p>';
const searchfield=(label,id)=>`<label class="input">${I.search}<input type="search" placeholder="${label}" aria-label="${label}" id="${id}" autocomplete="off"></label>`;
const choices=(opts,current)=>opts.map(x=>'<option '+(x===current?'selected':'')+'>'+esc(x)+'</option>').join('');
const chips=(opts,selected,k)=>opts.map(o=>'<button class="chip" data-'+k+'="'+esc(o)+'" aria-pressed="'+(selected===o)+'">'+esc(o)+'</button>').join('');
function toc(){
show('전체 목차',`<div class="menuitems">${Object.entries(sections).slice(1).map(([k,v])=>`<a href="#${k}">${v}${I.right}</a>`).join('')}</div>`);
}
function noteTable(head,rows){
 return '<div class="tablewrap"><table><thead><tr>'+head.map(h=>'<th scope="col">'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((x,i)=>i?'<td data-label="'+esc(head[i])+'">'+esc(x)+'</td>':'<th scope="row">'+esc(x)+'</th>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
function compareGroup(group){
 const changes=V2_CHANGES.filter(c=>c.category===group);
 return '<details class="compare"><summary>'+esc(group)+'<small>'+changes.length+'개</small>'+I.next+'</summary>'+
 changes.map(c=>{
 const name=esc(c.group)+' · '+esc(c.name);
 return '<div class="revision"><div><em>'+c.type+'</em> '+(c.now?'<button data-up="'+esc(c.key)+'">'+name+I.next+'</button>':name)+'</div>'+
 '<div><span>1버전</span>'+esc(c.old||'없음')+'</div><div><span>2버전</span>'+esc(c.now||'제외')+'</div></div>';
 }).join('')+'</details>';
}
function noteExtra(id,post){
 if(id==='tesla-colors')return '<p><a class="link" href="#comfort/9">테슬라 색상 설정 화면과 사용법 보기 →</a></p>';
 if(id==='growth')return noteTable(post.difficulty[0],post.difficulty.slice(1));
 if(id==='rules')return '<details class="compare"><summary>'+MUTATIONS.length+'종 효과와 중첩 수치'+I.next+'</summary>'+
 MUTATIONS.map(m=>'<button class="ruleline" data-mut="'+m.icon+'">'+icon(m)+'<span><strong>'+esc(m.name)+'</strong> · '+m.cost+'P'+(m.max>1?' · 최대 '+m.max+'중첩':'')+'<br>'+esc(m.description)+'</span>'+I.next+'</button>').join('')+
 '</details><details class="compare"><summary>돌연변이 배율 · 뉴비·쉬움·보통 (프로필 배율 제외)'+I.next+'</summary>'+noteTable(['투자량','랜덤','직접 투자'],MUTATION_XP.slice(1).map(x=>[x.points+'P',x.random+'배',x.manual==null?'—':x.manual+'배']))+'</details><p><a class="link" href="#mut">난이도별 배율 계산하기 →</a></p>';
 if(id==='balance')return '<p class="hint">2.0 출시 당시 기준입니다. 현재 수치는 <a class="link" href="#up">강화 도감 →</a>에서 확인하세요.</p><p>레벨당 효과 · 1회 비용 · 최대 레벨</p>'+
 [...new Set(V2_CHANGES.map(c=>c.category))].map(compareGroup).join('');
 return '';
}
let noteQuery='';
// Dated builds arrive newest first. Keep existing permalinks and the separate major-version overview.
const postDay=post=>post.build.match(/^\d{4}\.\d{2}\.\d{2} (?=\d\d:\d\d)/)?.[0] || post.id;
const postsByDay=new Map();
for(const post of RELEASE_NOTES){
 const key=postDay(post),day=postsByDay.get(key);
 if(!day)postsByDay.set(key,{...post,sections:[...post.sections]});
 else day.sections.push(['build-'+post.id,post.build.slice(11,16)+' · '+post.title,
  [post.build,...post.sections.flatMap(([,name,lines])=>lines.length?lines:[name])]]);
}
const dayPosts=[...postsByDay.values()];
const boardIndex=dayPosts.map((post,i)=>{
 const [date,...versions]=post.build.split(' · ');
 const search=clean([post.title,post.build,...post.summary.flat(),...post.sections.flatMap(([,name,items])=>[name,...items])].join(' '));
 const html='<li><a class="boardRow" href="#notes/'+esc(post.id)+'">'+
  '<span class="postNo">'+(dayPosts.length-i)+'</span><span class="postTitle">'+
  (i===0?'<strong>최신</strong>':'')+'<b>'+esc(post.title)+'</b></span>'+
  '<span class="postVer">'+esc(versions.join(' · '))+'</span><span class="postDate">'+esc(date)+'</span>'+I.next+'</a></li>';
 return {search,html};
});
function boardList(){
 const term=clean(noteQuery);
 const rows=term?boardIndex.filter(entry=>entry.search.includes(term)):boardIndex;
 $('#postCount').textContent=term?'검색 결과 '+rows.length+'건':'전체 '+rows.length+'건';
 $('#postList').innerHTML=rows.length?'<ol reversed class="posts">'+rows.map(row=>row.html).join('')+'</ol>':status('검색 결과가 없습니다.');
}
function noteBoard(){
 return title('notes')+'<section class="board" aria-label="배포 기록">'+
 '<div class="boardTools"><b id="postCount" role="status"></b>'+searchfield('제목 · 내용 · 버전 검색','postQuery')+'</div>'+
 '<div class="boardRow boardHead" aria-hidden="true"><span>번호</span><span>제목</span><span>버전</span><span>작성일</span></div>'+
 '<div id="postList"></div></section>';
}
function noteNav(post){
 const pos=dayPosts.indexOf(postsByDay.get(postDay(post)));
 const adjacent=(label,p)=>p?'<a href="#notes/'+esc(p.id)+'"><span>'+label+'</span><b>'+esc(p.title)+'</b>'+I.next+'</a>':'';
 return '<div role="navigation" class="noteNav" aria-label="다른 패치노트">'+adjacent('다음 글',dayPosts[pos-1])+adjacent('이전 글',dayPosts[pos+1])+
 '<a class="noteBack" href="#notes">목록으로</a></div>';
}
function notes(arg){
 if(!arg)return noteBoard();
 const [version,section]=arg.split(':');
 const archived=['2-1017','2-1038','2-1107','2-1128'];
 const key=archived.includes(version)?'2-current':version;
 const post=dayPosts.find(n=>n.id===key)||RELEASE_NOTES.find(n=>n.id===key);
 if(!post)return noteBoard();
 const link=id=>'#notes/'+post.id+(id?':'+id:'');
 return title('notes',post.build,esc(post.title))+
 '<div class="overview">'+noteTable(post.columns||['구분','1버전','2버전'],post.summary)+'</div>'+
 '<div class="sectionbar"><h2>세부 패치노트</h2><a href="#notes">목록으로 '+I.next+'</a></div><div class="reader release"><aside><div><h3>바로가기</h3>'+
 post.sections.map(([id,name])=>'<a class="'+(section===id?'selected':'')+'" href="'+link(id)+'">'+esc(name)+'</a>').join('')+
 '</div></aside><article>'+post.sections.map(([id,name,items])=>'<section id="change-'+id+'"><h2>'+esc(name)+'</h2><ul>'+
 items.map(line=>{
  const parts=line.split(' | ');
  return '<li>'+(parts.length>1?'<b>'+esc(parts[0])+'</b> · ':'')+esc(parts.at(-1))+'</li>';
 }).join('')+'</ul>'+noteExtra(id,post)+'</section>').join('')+
 '<div class="tags">'+menuHTML(['install','profiles','up','mut'])+'</div></article></div>'+noteNav(post);
}

function guide(k,section){
 let navlinks='',body='';
 const groups=k==='mods'?{1:'설치와 업데이트',7:'외부 모드',3:'실행 확인과 관리'}:null;
 for (const p of GUIDE[k]){
  if(groups?.[p.id])navlinks+='<h3>'+groups[p.id]+'</h3>';
  navlinks+='<a class="'+(p.id===section?'selected':'')+'" href="#'+k+'/'+p.id+'">'+esc(p.title.replace(/^\d+\. /,''))+'</a>';
  body+='<section id="'+k+'-'+p.id+'"><h2>'+esc(p.title)+'</h2>'+p.body+'</section>';
 }
 const related={intro:['install','profiles','play','mut'],install:['mods','play'],profiles:['play','mayors','up'],play:['mayors','profiles','mut'],mods:['comfort','install','help'],comfort:['mods','help'],help:['mods','install']};
 return title(k,'',k==='play'?'생존 게임과 캠페인':sections[k])+
 `<div class="reader release"><aside><div>${groups?'':'<h3>이 페이지에서</h3>'}${k==='help'?'<a href="#help/lookup">오류 번호 찾기</a>':''}${navlinks}</div></aside>
 <article>${k==='help'?'<div id="lookup"><h2>오류 번호 찾기</h2>'+searchfield('예: 20014, 모드 충돌','errorQuery')+'<div id="diagnosis"></div></div>':''}
 ${k==='install'?tmzDownload:''}
 ${body}<div class="tags">${menuHTML(related[k])}</div></article></div>`;
}
function errorList(){
 let q=$('#errorQuery').value.trim().replace(/^\[(\d+)\]$/,'$1');
 const items=ERRORS.filter(e=>match(e.code+e.title+e.action,q));
 $('#diagnosis').innerHTML=items.length?(!q?'<p class="muted">번호가 없다면 아래에서 증상을 찾아보세요.</p>':'')+
 '<div class="codes">'+items.map(e=>`<details ${q&&items.length<=3?'open':''}><summary><code>${e.code}</code> ${esc(e.title)}${I.next}</summary><p>${esc(e.action)}</p></details>`).join('')+'</div>':status('해당 번호 없음');
}
const uf={cat:'전체',group:'모든 분류',q:''};
const cats=['전체','경제','유닛','건물','방어타워','특수 능력','좀비 강화'];
const allUp=UPGRADES.slice().sort((a,b)=>cats.indexOf(a.category)-cats.indexOf(b.category));
const upName=u=>u.name.startsWith(u.group)?u.name:u.group+' · '+u.name;
function upgrades(){
 return title('up','기본 프리셋 · 원본 / 1레벨 / 최대 레벨')+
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
 return title('mut','싱글 전용 · 이번 판에만 적용 · 강화 포인트와 별도')+
 `<div class="xp"><label>투자량 <output id="budget"></output><input id="p" aria-label="돌연변이원 투자량" type="range" min="0" max="${MUTATION_XP.length-1}" value="3"></label>
 <select id="diff" aria-label="프로필 난이도"><option value="20">뉴비</option><option value="8">쉬움</option><option value="4" selected>보통</option><option value="1.5">고난</option><option value="1">불지옥</option></select>
 <div>랜덤 <b id="rx"></b></div><div>직접 투자 <b id="mx"></b></div></div><p id="zrolls" class="muted"></p><p class="muted">프로필 기본 배율 포함 · 직접 투자는 추가분의 30% · 최소 생존일, 저난이도 감액 및 이벤트 제외</p>
 <div class="filters">${searchfield('이름 또는 효과 검색','mq')}<div class="chips" id="mcat"></div></div><div id="mlist"></div>`;
}
function xp(){
 const p=+$('#p').value,d=+$('#diff').value,entry=MUTATION_XP[p];
 const [random,manual]=entry[d];
 $('#budget').textContent=p+'P';
 const rolls=({20:1,8:2,4:3,1.5:4,1:5})[d];
 $('#zrolls').textContent='좀비 강화 추가 추첨 '+(p*rolls)+'회 · 1P당 '+rolls+'회 · 랜덤박스 별도, 최대 레벨 도달 시 제외';
 $('#rx').textContent='× '+nums(random);
 $('#mx').textContent=manual==null?'최대 20P':'× '+nums(manual);
}
const icon=m=>'<i class="muticon" style="background-position:'+m.icon%6*20+'% '+Math.floor(m.icon/6)*12.5+'%"></i>';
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
const tiers=[0,1,2,3,4], populations=['','30','200','600','1,200'], loads=[0,3,9,18,27];
function mayorBook(){
 return title('mayors')+
 '<p class="mayIntro"><b>일반 시장</b>은 선출 보상입니다. <b>시장은 스파이입니다</b>를 켜면 같은 인물의 <b>좀비 시장</b> 효과도 함께 적용됩니다.</p>'+
 '<p class="muted maySmall">기본 설정 · 좀비 강화 0레벨 기준입니다. 강화 조합은 후보마다 고정되며, 투자 단계·설정에 따라 수치는 달라집니다. 꺼진 항목과 최대 레벨 항목은 제외됩니다. 구버전에서 이미 선출한 시장은 기존 효과를 유지합니다.</p>'+
 '<div class="mayBody"><div id="mayTools"><div class="mayTabs" aria-label="시장 단계">'+
 tiers.map(t=>'<button type="button" data-tier="'+t+'" aria-pressed="'+(!t)+'">'+(t?t+'시장':'전체')+' <small>'+MAYORS.filter(m=>!t||m.t===t).length+'</small></button>').join('')+
 '</div>'+searchfield('시장 이름 · 보상 · 좀비 강화','mayQuery')+
 '<select id="mayView" aria-label="표시할 효과"><option value="both">두 효과 모두</option><option value="normal">일반 시장만</option><option value="spy">좀비 시장만</option></select>'+
 '<button class="chip" id="mayCompare" disabled>비교 0/2</button></div>'+
 '<div class="mayLine"><span id="mayCount" role="status"></span><button id="mayReset">전체 보기 ↺</button></div>'+
 '<div id="mayList"></div></div>';
}
function mayorFace(m){
 // The original installer lists the candidates in tier order, 73 px apart.
 return '<i class="mayFace" aria-hidden="true" style="background-image:url(shots/mayors-'+m.t+'.png);background-position:-38px -'+(217+73*m.row)+'px"></i>';
}
function mayorCard(m,view,picks){
 const id=esc(m.id),chosen=picks.has(m.id),face=mayorFace(m);
 return '<div class="mayCard" id="mayor-'+id+'"><div class="mayHead"><span>'+m.t+'시장</span><a href="#mayors/'+id+'">'+esc(m.name)+'</a>'+
 (m.pig?'<small>흑돼지</small>':'')+'<button class="chip" type="button" data-compare="'+id+'" aria-label="'+esc(m.name)+' 비교" aria-pressed="'+chosen+'">'+(chosen?'✓ 선택':'+ 비교')+'</button></div>'+
 (view==='spy'?'':'<div class="maySide">'+face+'<div><b>일반 시장</b><p>'+esc(m.reward)+'</p></div></div>')+
 (view==='normal'?'':'<div class="maySide covert">'+face+'<div><b>좀비 시장 · 강화 '+loads[m.t]+'개</b><p class="mayQuote">“'+esc(m.quote)+'”</p>'+
 m.boost.map(([who,what])=>'<div class="mayBoost"><strong>'+esc(who)+'</strong> <span>'+esc(what)+'</span></div>').join('')+'</div></div>')+'</div>';
}
function setupMayors(arg){
 const query=$('#mayQuery'),view=$('#mayView'),list=$('#mayList'),compare=$('#mayCompare'),tabs=$('#mayTools'),picks=new Set();
 const focus=MAYORS.find(m=>m.id===arg);
 let tier=focus?.t||0,comparing=false;
 function draw(){
  const q=query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches=MAYORS.filter(m=>{
   if(comparing)return picks.has(m.id);
   if(tier&&m.t!==tier)return false;
   const terms=clean([m.name,m.t+'시장',m.pig?'흑돼지':'',view.value!=='spy'?m.reward:'',
     view.value!=='normal'?[m.quote,...m.boost.flat()].join(' '):''].join(' '));
   return q.every(word=>terms.includes(clean(word)));
  });
  tabs.querySelectorAll('[data-tier]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.tier===tier)));
  compare.disabled=picks.size!==2;
  compare.textContent=comparing?'비교 닫기':'비교 '+picks.size+'/2';
  compare.setAttribute('aria-pressed',String(comparing));
  $('#mayCount').textContent=matches.length+'명 · '+(comparing?'선택한 두 후보':picks.size?[...picks].map(id=>MAYORS.find(m=>m.id===id).name).join(' / '):'흑돼지 전용 후보는 별도 표시 · 두 명을 골라 비교하세요.');
  list.innerHTML=matches.length?(comparing?'<div class="mayGrid">'+matches.map(m=>mayorCard(m,view.value,picks)).join('')+'</div>':
    tiers.slice(1).map(t=>{
     const rows=matches.filter(m=>m.t===t);
     return !rows.length?'':'<section class="mayGroup"><h2>'+t+'시장 <small>인구 '+populations[t]+'명 · 좀비 강화 '+loads[t]+'개</small><a class="shot" href="shots/mayors-'+t+'.png">설정 화면 보기</a></h2><div class="mayGrid">'+
     rows.map(m=>mayorCard(m,view.value,picks)).join('')+'</div></section>';
    }).join('')):status('일치하는 시장이 없습니다. 검색어나 단계를 바꿔 보세요.');
 }
 function top(){tabs.parentElement.scrollIntoView({block:'start'});}
 query.oninput=()=>{comparing=false;draw();top()};
 view.onchange=()=>{draw();top()};
 tabs.onclick=e=>{
  const b=e.target.closest('[data-tier]');if(!b)return;
  tier=+b.dataset.tier;comparing=false;draw();top();
 };
 list.onclick=e=>{
  const b=e.target.closest('[data-compare]');if(!b)return;
  const id=b.dataset.compare,wasComparing=comparing;
  if(picks.has(id)){picks.delete(id);comparing=false;}
  else{
   if(picks.size===2)picks.delete(picks.values().next().value);
   picks.add(id);
  }
  draw();
  if(wasComparing)top();
  else list.querySelector('[data-compare="'+id+'"]')?.focus({preventScroll:true});
 };
 compare.onclick=()=>{comparing=!comparing;draw();top()};
 $('#mayReset').onclick=()=>{tier=0;query.value='';view.value='both';picks.clear();comparing=false;draw();top()};
 draw();
 return focus?document.getElementById('mayor-'+focus.id):null;
}
function introRule(id,example){
 const m=MUTATIONS.find(item=>item.id===id);
 if(!m)return '';
 return `<button class="ruleline" data-mut="${m.icon}">${icon(m)}<span><strong>${esc(m.name)}</strong><br>${esc(example)}</span>${I.next}</button>`;
}
GUIDE.intro=[
 {id:'1',title:'TMZ는 어떤 모드인가요?',body:`<p>호수를 등지고 도시를 지었습니다. 그런데 이번 판에는 좀비가 물 위를 걸어옵니다. 비워 뒀던 호숫가에 벽을 세울까요, 기동 부대를 돌릴까요?</p>
 <p><strong>TMZ(The More Zombies)</strong>는 <i>They Are Billions</i>의 생존 게임을 바꾸는 팬메이드 모드입니다. 기본 TMZ에서는 맵 크기와 감염자 수, 웨이브 물량을 직접 정합니다. <strong>TMZ 캠페인</strong>에서는 여기에 매 판 달라지는 규칙과 다음 판까지 이어지는 성장이 더해집니다.</p>`},
 {id:'2',title:'스타2 협동전처럼, 매 판 달라지는 규칙',body:`<p>스타크래프트 2 협동전의 돌연변이처럼, 익숙한 맵에도 특별한 규칙이 붙습니다. TMZ에서는 <strong>싱글 생존 게임</strong>에서 이 규칙을 ‘돌연변이원’으로 직접 고르거나, 랜덤으로 뽑아 맵에 들어간 뒤 확인할 수 있습니다.</p>
 ${introRule('fish','좀비만 물을 건넙니다. 호수 쪽에도 방어선이 필요합니다.')}
 ${introRule('night','밤에는 아군 시야가 절반으로 줄어듭니다. 감시타워와 레이더로 사각지대를 밝히세요.')}
 ${introRule('spy','시장의 공약은 그대로지만, 당선되면 좀비도 강해집니다. 어느 쪽의 불이익을 감당할지 골라야 합니다.')}
 <p>여러 효과를 함께 고를 수도 있습니다. 물을 건너는 좀비가 밤에 몰려온다면, 호숫가를 밝힐 곳부터 찾아보세요.</p>`},
 {id:'3',title:'로그라이크 방식으로, 패배해도 남는 성장',body:`<p><strong>이번 판에만 적용되는 것</strong>은 돌연변이원과 랜덤으로 뽑은 강화입니다. 아군뿐 아니라 좀비도 강해집니다. 랜덤으로 시작하면 매번 다른 조합에 맞춰 병력과 방어선을 짜게 됩니다.</p>
 <p><strong>프로필에 남는 것</strong>은 경험치와 레벨, 직접 투자한 강화입니다. 최소 생존 기간을 채우면 패배해도 경험치를 받습니다. 예를 들어 보통 난이도 80일 게임에서는 20일을 버틴 뒤 도시가 무너져도 다음 판을 준비할 수 있습니다.</p>
 <p>레벨이 오르면 새 포인트를 어디에 쓸지 정하세요. 지난번에 첫 웨이브를 못 막았다면 시작 병력을 늘리고, 후반에 밀렸다면 주력 병종에 투자해 다시 도전해 보세요.</p>`},
 {id:'4',title:'첫 판은 이렇게 시작해 보세요',body:`<p>생존 게임에서 <strong>보통</strong> 난이도 프로필을 고르고 돌연변이원을 <strong>랜덤 1P</strong>로 맞춰 보세요. 어떤 규칙이 뽑혔는지는 맵에 들어가면 알 수 있습니다.</p>
 <p>레벨을 올려 포인트를 얻었다면 아군 강화를 <strong>랜덤+수동</strong>으로 바꿔 보세요. 꼭 필요한 강화만 직접 찍고 남은 포인트로 매 판 새 조합을 뽑을 수 있습니다.</p>`}
];
const textOnly=s=>s.replace(/<[^>]*>/g,' ').replaceAll('&amp;','&');
const searchData=[...Object.entries(GUIDE).flatMap(([k,parts])=>parts.map(p=>[p.title,sections[k],textOnly(p.body),'href="#'+k+'/'+p.id+'"'])),
 ...MAYORS.map(m=>[m.name,`시장 도감 · ${m.t}시장`,[m.reward,m.quote,...m.boost.flat()].join(" "),`href="#mayors/${m.id}"`]),
 ...MUTATIONS.map(m=>[m.name,'돌연변이원',m.description,'data-mut="'+m.icon+'"']),
 ...allUp.map(u=>[upName(u),u.category,u.description,'data-up="'+esc(u.key)+'"']),
 ...ERRORS.map(e=>[e.code+' · '+e.title,'문제 해결',e.action,'href="#help/error-'+e.code+'"']),
 ...dayPosts.flatMap(post=>[[post.title,'패치노트',post.build+' '+post.summary.flat().join(' '),'href="#notes/'+post.id+'"'],
 ...post.sections.map(([id,name,items])=>[name+' · '+post.build.split(' · ')[0],'패치노트',items.join(' '),'href="#notes/'+post.id+':'+id+'"'])])];
function results(){
 const q=$('#query').value.trim();
 if(!q){$('#matches').innerHTML='<h3>바로가기</h3><div class="tags">'+menuHTML(['intro','install','mods','comfort','play','mayors','up','mut','help'])+'</div><h3>추천 검색어</h3><div class="tags">'+['주거지 금 수입','연쇄 번개 화살','마트료시카','20014'].map(q=>'<button data-quick="'+q+'">'+q+'</button>').join('')+'</div>';return}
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
 let [key,arg='']=location.hash.slice(1).split('/');
 // Preserve shared #loader links from before the mod guide was merged.
 if(key==='play'&&arg==='11'){
  key='mayors';arg='';
  if(location.protocol==='https:'||location.protocol==='http:')history.replaceState(history.state,'','#mayors');
 }
 if(key==='mods'&&arg==='pic-blueprint')key='comfort';
 if(key==='loader'){
  key='mods';
  if(!arg.startsWith('pic-'))arg=String(11+(/^[1-7]$/.test(arg)?Number(arg):1));
  if(location.protocol==='https:'||location.protocol==='http:')history.replaceState(history.state,'','#mods/'+arg);
 }
 const k=Object.hasOwn(sections,key)?key:'home';
 for(const d of [popup,finder])if(d.open)d.close();
 openMenu(false);
 nav.querySelectorAll('a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+k?'page':'false'));
 document.title=k==='home'?'TMZ 생존 가이드':sections[k]+' · TMZ 생존 가이드';
 main.innerHTML=k==='home'?home():'<div class="bound page">'+(k==='mayors'?mayorBook():k==='mut'?mutations():k==='up'?upgrades():k==='notes'?notes(arg):guide(k,arg))+'</div>';
 if(k==='notes'&&$('#postQuery')){
  const input=$('#postQuery');
  input.value=noteQuery;
  input.oninput=()=>{noteQuery=input.value;boardList()};
  boardList();
 }
 let target=k==='notes'?document.getElementById('change-'+arg.split(':')[1]):arg&&(arg.startsWith('pic-')||/^\d+$/.test(arg))?document.getElementById(k+'-'+arg):null;
 if(k==='mayors')target=setupMayors(arg);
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
