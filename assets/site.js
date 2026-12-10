(function(){
var B=new URL("../",document.currentScript.src).href; // 사이트 루트(하위 경로 배포에서도 동작)
var H=window.HOME,L=H.links;
function card(it){
  var a=document.createElement("a");a.className="card";a.href=B+"lib/item.html?k="+encodeURIComponent(it.id);
  a.innerHTML='<div class="thumb'+(it.img.indexOf("cover")>-1?' cover':'')+'"><img src="'+B+it.img+'" alt=""></div><div><span class="tag">'+it.kind+'</span> <span class="kw">검색어 「'+it.key+'」</span><h3>'+it.title+'</h3><p>'+it.sum+'</p></div>';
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
  el.innerHTML='<div class="detail"><div class="pic"><img src="'+B+it.img+'" alt=""></div><div><span class="tag">'+it.kind+'</span> <span class="kw">검색어 「'+it.key+'」</span><h1 style="font-size:clamp(24px,5vw,34px);margin-top:8px">'+it.title+'</h1><p class="lead">'+it.sum+'</p><ul class="pts">'+it.points.map(function(p){return"<li>"+p+"</li>"}).join("")+'</ul><div class="row">'+cta+'<a class="btn ghost" href="'+B+'lib/index.html">자료실 목록</a></div></div></div>'};
window.renderLinks=function(el){
  var d=[["youtube","ic-cmd.webp","유튜브","AI 운영 자동화 영상"],["openchat","ic-chat.webp","오픈채팅 단톡방","공지에서 무료 전자책 신청"],["instagram","ic-doc.webp","인스타그램","캡션의 검색어로 자료 찾기"],["threads","ic-mail.webp","스레드","짧은 글과 자료 안내"],["column","ic-report.webp","카페 칼럼","칼럼 모아보기"],["brunch","ic-doc.webp","브런치","연재 글"]];
  el.innerHTML=d.filter(function(x){return L[x[0]]}).map(function(x){return'<a href="'+L[x[0]]+'" rel="noopener"><img src="'+B+'assets/'+x[1]+'" alt=""><div><b>'+x[2]+'</b><span>'+x[3]+'</span></div></a>'}).join("")};
document.querySelectorAll("[data-form]").forEach(function(a){a.href=H.formUrl;a.rel="noopener"});
})();
