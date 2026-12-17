(function(){
var B=new URL("../",document.currentScript.src).href; // 사이트 루트(하위 경로 배포에서도 동작)
var H=window.HOME,L=H.links;
/* 아이콘 세트: Lucide (ISC 라이선스, https://lucide.dev). 24px 격자, 선 두께 2, 단색. data.js 항목에 icon:"이름"만 적는다. */
var IC={book:'<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',
news:'<path d="M15 18h-5"/><path d="M18 14h-8"/><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2"/><rect width="8" height="4" x="10" y="6" rx="1"/>',
chat:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
form:'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
help:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>'};
/* 예전 img 지정(ic-*.webp)만 있는 항목도 같은 아이콘으로 */
var OLD={"ic-doc":"book","ic-cmd":"terminal","ic-report":"news","ic-chat":"chat","ic-mail":"file"};
function tile(it,big){
  // 12/17 사장님: 서비스 로고·이미지 아이콘(logo:{src,bg,full}) — full이면 타일을 이미지로 가득 채움
  if(it.logo)return'<div class="tile logo'+(it.logo.full?' full':'')+(big?' big':'')+'" style="background:'+(it.logo.bg||"#fff")+'"><img src="'+B+it.logo.src+'" alt=""></div>';
  var c=it.img&&it.img.indexOf("cover")>-1&&!it.icon;
  var n=it.icon||(it.img&&OLD[it.img.replace(/^.*\//,"").replace(/\.\w+$/,"")])||"file";
  return'<div class="tile'+(big?' big':'')+(c?' cover':'')+'">'+(c?'<img src="'+B+it.img+'" alt="">':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(IC[n]||IC.file)+'</svg>')+'</div>'}
function card(it){
  // 12/17 사장님: 중간 소개 페이지(item.html) 없이 바로 목적지로 — 무료 자료는 무료 전자책 신청 페이지, 나머지는 해당 링크
  var a=document.createElement("a");a.className="card";
  a.href=it.how==="free"?B+"free.html":(L[it.url]||B+"lib/item.html?k="+encodeURIComponent(it.id));
  if(it.how!=="free"&&L[it.url])a.rel="noopener";
  a.innerHTML=tile(it)+'<div><span class="tag">'+it.kind+'</span> <span class="kw">검색어 「'+it.key+'」</span><h3>'+it.title+'</h3><p>'+it.sum+'</p></div>';
  return a}
window.renderList=function(el,q){
  el.innerHTML="";var n=0;q=(q||"").trim().toLowerCase();
  H.items.forEach(function(it){
    var hay=(it.key+it.title+it.kind+it.sum).toLowerCase();
    if(!q||hay.indexOf(q)>-1){el.appendChild(card(it));n++}});
  if(!n){el.innerHTML='<p class="empty">찾은 자료가 없습니다. 인스타 캡션에 적힌 검색어를 그대로 넣어 보세요.</p>'}};
window.renderDetail=function(el){
  var id=new URLSearchParams(location.search).get("k");
  var it=H.items.filter(function(x){return x.id===id})[0];
  if(!it){el.innerHTML='<p class="empty">자료를 찾지 못했습니다. <a href="'+B+'lib/index.html">자료실로 돌아가기</a></p>';return}
  document.title=it.title+" | 카이안 자료실";
  var cta=it.how==="free"?'<a class="btn" href="'+B+'free.html">무료 전자책 신청 안내 보기</a>':'<a class="btn" href="'+L[it.url]+'" rel="noopener">바로 가기</a>';
  el.innerHTML='<div class="detail">'+tile(it,1)+'<div><span class="tag">'+it.kind+'</span> <span class="kw">검색어 「'+it.key+'」</span><h1 style="font-size:clamp(24px,5vw,34px);margin-top:8px">'+it.title+'</h1><p class="lead">'+it.sum+'</p><ul class="pts">'+it.points.map(function(p){return"<li>"+p+"</li>"}).join("")+'</ul><div class="row">'+cta+'<a class="btn ghost" href="'+B+'lib/index.html">자료실 목록</a></div></div></div>'};
window.renderLinks=function(el){
  // 12/10 사장님: 아이콘 구분이 안 됨 → 각 서비스 실제 로고(Simple Icons, CC0)와 브랜드 바탕색
  var d=[["youtube","logo-youtube.svg","#FFFFFF","유튜브","AI 운영 자동화 영상"],["openchat","logo-kakaotalk.svg","#FEE500","오픈채팅 단톡방","공지에서 무료 전자책 신청"],["instagram","logo-instagram.svg","#FFFFFF","인스타그램","캡션의 검색어로 자료 찾기"],["threads","logo-threads.svg","#FFFFFF","스레드","짧은 글과 자료 안내"],["column","logo-naver.svg","#FFFFFF","네이버 카페 칼럼","칼럼 모아보기"],["brunch","ic-doc.webp","#FFFFFF","브런치","연재 글"]];
  el.innerHTML=d.filter(function(x){return L[x[0]]}).map(function(x){return'<a href="'+L[x[0]]+'" rel="noopener"><span class="lg" style="background:'+x[2]+'"><img src="'+B+'assets/'+x[1]+'" alt="'+x[3]+' 로고"></span><div><b>'+x[3]+'</b><span>'+x[4]+'</span></div></a>'}).join("")};

window.renderBook2=function(el){
  var b=H.book2;if(!b)return;
  el.innerHTML='<div class="b2"><img src="'+B+b.img+'" alt="'+b.title+' 책 표지"><div><span class="soon">'+b.date+'</span><h3>『'+b.title+'』</h3><p class="sub">'+b.sub+'</p><p class="slogan">「'+b.slogan+'」</p><ul class="pts"><li><b>'+b.early+'</b></li><li>'+b.later+'</li></ul><div class="row"><a class="btn" href="'+L.openchat+'" rel="noopener">'+b.cta+'</a></div></div></div>'};
function yt(v){return"https://www.youtube.com/watch?v="+v}
function vcard(x,s){return'<a class="vc'+(s?' sh':'')+'" href="'+yt(x.v)+'" rel="noopener" target="_blank"><img loading="lazy" src="https://i.ytimg.com/vi/'+x.v+'/mqdefault.jpg" alt=""><span>'+x.t+'</span></a>'}
window.renderVideos=function(el){
  el.innerHTML=H.videos.map(function(g){
    var body='<div class="vgrid">'+g.longs.map(function(x){return vcard(x)}).join("")+'</div>'+(g.shorts.length?'<h4>쇼츠 '+g.shorts.length+'편</h4><div class="vgrid s">'+g.shorts.map(function(x){return vcard(x,1)}).join("")+'</div>':'');
    var n=g.longs.length+g.shorts.length;
    return g.fold?'<details class="vg"><summary><h3>'+g.title+' <small>'+n+'편</small></h3></summary><p class="lead">'+g.desc+'</p>'+body+'</details>':'<div class="vg"><h3>'+g.title+' <small>롱폼 '+g.longs.length+' · 쇼츠 '+g.shorts.length+'</small></h3><p class="lead">'+g.desc+'</p>'+body+'</div>'}).join("")+'<p class="note">공개된 영상만 모았어요. 새 영상이 공개되면 이어서 추가합니다.</p><div class="row"><a class="btn ghost" href="'+L.youtube+'" rel="noopener">유돈노 채널 전체 보기</a></div>'};
window.renderColumns=function(el){
  el.innerHTML=H.columns.map(function(g){return'<div class="vg"><h3>'+g.title+' <small>'+g.posts.length+'편</small></h3><p class="lead">'+g.desc+'</p><ul class="cl">'+g.posts.map(function(p){return'<li><a href="'+p.u+'" rel="noopener" target="_blank">'+p.t+'</a></li>'}).join("")+'</ul></div>'}).join("")+'<p class="note">칼럼은 네이버 카페(디하클)에서 읽어요. 카페 로그인이 필요할 수 있어요.</p><div class="row"><a class="btn ghost" href="'+H.columnIndex+'" rel="noopener">카페 칼럼 모아보기 글 열기</a></div>'};

window.renderNews=function(el,q){
  q=(q||"").trim().toLowerCase();var N=(H.news||[]).slice().sort(function(a,b){return a.date<b.date?1:-1});
  var now=new Date(),n7=7*864e5;
  var list=N.filter(function(x){return!q||(x.key+x.title+x.sum+x.action+x.cat+(x.next||"")).toLowerCase().indexOf(q)>-1});
  if(!N.length){el.innerHTML='<div class="soon-box"><h3>곧 시작합니다</h3><p>매주 화·금 업데이트</p><p class="lead">새 AI 소식을 공식 원문으로 확인한 뒤, 오늘 해볼 일 한 장으로 정리해 올려 드려요.</p></div>';return}
  if(!list.length){el.innerHTML='<p class="empty">찾은 소식이 없습니다. 다른 검색어를 넣어 보세요.</p>';return}
  el.innerHTML='<p class="lead">매주 화·금 업데이트합니다. 공식 문서를 직접 확인한 소식만 올려요.</p>'+list.map(function(x){
    var d=new Date(x.date+"T00:00:00"),isNew=now-d<=n7&&now>=d;
    var src=x.src.map(function(s){return'<a href="'+s.u+'" rel="noopener" target="_blank">'+s.n+'</a>'}).join(" · ");
    return'<article class="nw"><div class="nh"><span class="dt">'+x.date.replace(/-/g,".")+'</span><span class="tag">'+x.cat+'</span>'+(isNew?'<span class="new">NEW</span>':'')+'<span class="st">'+x.status+'</span></div><h3>'+x.title+'</h3><p>'+x.sum+'</p><div class="act"><b>그래서 뭘 하면 되나</b>'+x.action+'</div>'+(x.next?'<p class="nx">다음으로 · '+x.next+'</p>':'')+'<p class="sr"><span class="kw">검색어 「'+x.key+'」</span> · 출처 '+src+'</p></article>'}).join("")};
window.initTabs=function(){
  var ts=[].slice.call(document.querySelectorAll("[data-tab]")),ps=[].slice.call(document.querySelectorAll("[data-pane]"));
  function go(n,push){ts.forEach(function(t){var on=t.dataset.tab===n;t.classList.toggle("on",on);t.setAttribute("aria-selected",on)});ps.forEach(function(p){p.hidden=p.dataset.pane!==n});if(push)history.replaceState(null,"","#"+n)}
  window.goTab=function(n){go(n,1)};ts.forEach(function(t){t.onclick=function(){go(t.dataset.tab,1)}});
  var h=location.hash.slice(1);go(ts.some(function(t){return t.dataset.tab===h})?h:"items")};
document.querySelectorAll("[data-form]").forEach(function(a){a.href=H.formUrl;a.rel="noopener"});
})();
