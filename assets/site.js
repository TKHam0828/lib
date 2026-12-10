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
  var c=it.img&&it.img.indexOf("cover")>-1&&!it.icon;
  var n=it.icon||(it.img&&OLD[it.img.replace(/^.*\//,"").replace(/\.\w+$/,"")])||"file";
  return'<div class="tile'+(big?' big':'')+(c?' cover':'')+'">'+(c?'<img src="'+B+it.img+'" alt="">':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(IC[n]||IC.file)+'</svg>')+'</div>'}
function card(it){
  var a=document.createElement("a");a.className="card";a.href=B+"lib/item.html?k="+encodeURIComponent(it.id);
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
document.querySelectorAll("[data-form]").forEach(function(a){a.href=H.formUrl;a.rel="noopener"});
})();
