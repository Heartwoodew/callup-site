(function(){
  var src=new URLSearchParams(location.search);
  var keys=["utm_source","utm_medium","utm_campaign","utm_content","utm_term","gclid","fbclid"];
  document.querySelectorAll('a[href*="jobs.heartwoodew.com/app"]').forEach(function(a){
    try{
      var u=new URL(a.href, location.href);
      if(u.hostname!=="jobs.heartwoodew.com") return;
      u.searchParams.set("region","US");
      keys.forEach(function(k){
        if(src.has(k) && !u.searchParams.has(k)) u.searchParams.set(k, src.get(k));
      });
      a.href=u.toString();
    }catch(e){}
  });
})();

(function(){
  var input=document.getElementById("extra-crew");
  var total=document.getElementById("us-total");
  if(!input || !total) return;
  var money=function(n){return new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(n)};
  function update(){
    var extra=Math.min(999,Math.max(0,Math.floor(Number(input.value)||0)));
    input.value=extra;
    total.textContent=money(50+5*extra);
  }
  input.addEventListener("input", update);
  input.addEventListener("change", update);
  update();
})();
