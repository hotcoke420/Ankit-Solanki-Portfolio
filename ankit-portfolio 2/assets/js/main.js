(function(){
var S=[["LinkedIn Personal Branding","Profile positioning and content that builds your professional presence."],["Instagram Branding","A consistent look for your feed, stories and highlights."],["Social Media Management","Planning, designing and posting content across platforms."],["Content Creation & Marketing","Creatives and campaigns that get noticed."],["Graphic Design","Logos, flyers, brochures, banners, business cards and print."],["Video Editing & Production","Reels, shorts, captions, transitions and colour correction."],["Digital Marketing","Visuals and messaging built for online campaigns."],["SEO & Online Presence","Helping your brand show up and look credible online."],["Healthcare Marketing","Clear, trustworthy creatives and reels for clinics and doctors."],["Email & Communication Marketing","Branded email and communication material."],["Creative Consulting & Support","Hands-on creative guidance for your brand."]];
document.getElementById("svc").innerHTML=S.map(function(s,i){return '<div class="sv"><i>'+String(i+1).padStart(2,"0")+'</i><h4>'+s[0].replace("&","&amp;")+'</h4><p>'+s[1]+'</p></div>'}).join("");
var w=["Graphic Designer","Video Editor","Freelancer","Brand Creative"],wi=0,ci=0,del=false,t=document.getElementById("typed");
(function ty(){var f=w[wi];ci+=del?-1:1;t.textContent=f.slice(0,ci);var d=del?50:110;
if(!del&&ci==f.length){del=true;d=1400}else if(del&&ci==0){del=false;wi=(wi+1)%w.length;d=300}setTimeout(ty,d)})();
var h=document.getElementById("header"),n=document.getElementById("nav"),L=[].slice.call(n.querySelectorAll("a"));
function sc(){h.classList.toggle("sc",scrollY>80);var p=scrollY+120;L.forEach(function(a){var s=document.querySelector(a.hash);a.classList.toggle("on",s.offsetTop<=p&&s.offsetTop+s.offsetHeight>p)})}
addEventListener("scroll",sc);sc();
document.getElementById("tg").onclick=function(){n.classList.toggle("o")};n.onclick=function(){n.classList.remove("o")};
document.querySelectorAll(".flt li").forEach(function(li){li.onclick=function(){document.querySelector(".flt .on").classList.remove("on");li.classList.add("on");
document.querySelectorAll(".pf figure").forEach(function(f){f.classList.toggle("hide",li.dataset.f!="all"&&f.dataset.c!=li.dataset.f)})}});
var lb=document.getElementById("lb"),lc=document.getElementById("lbc");
function cl(){lb.classList.remove("o");lc.innerHTML=""}
document.querySelectorAll(".zoom").forEach(function(a){a.onclick=function(e){e.preventDefault();
lc.innerHTML=a.dataset.v?'<video src="'+a.dataset.v+'" controls autoplay playsinline></video>':'<img src="'+a.getAttribute("href")+'" alt="">';lb.classList.add("o")}});
document.getElementById("x").onclick=cl;lb.onclick=function(e){if(e.target==lb)cl()};
document.getElementById("cf").onsubmit=function(e){e.preventDefault();var f=e.target;
location.href="mailto:ankitsolanki.works@gmail.com?subject="+encodeURIComponent(f.subject.value)+"&body="+encodeURIComponent(f.message.value+"\n\n"+f.name.value+" ("+f.email.value+")")};
})();
