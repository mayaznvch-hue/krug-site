/* KRUG · сайт – демо-данные в формате /api/app/public и общие помощники */
window.KRUG = {
  bot: "https://t.me/KRUG_LOYALTY_bot",
  app: "https://krug.sadovniki.online/app",
  api: "https://krug.sadovniki.online",
  // пример афиши (на живом сайте – GET /api/app/public → events)
  events: [
    {id:1,title:"Ночь длинных сетов",club:"Кочевники",d:"2026-12-18",wd:"ПТ",t:"23:00",price:0,left:120,limit:200,lineup:["Useless Colour","Fines","Quo"],poster:""},
    {id:2,title:"Глубина",club:"Кочевники",d:"2026-12-19",wd:"СБ",t:"23:59",price:500,left:34,limit:150,lineup:["Yuridis","Sorge b2b Mira"],poster:"alt"},
    {id:3,title:"Круг 001",club:"Сфера",d:"2026-12-25",wd:"ПТ",t:"22:00",price:700,left:80,limit:250,lineup:["Leto","Rust","Kama"],poster:"blue"},
    {id:4,title:"Тёплый пол",club:"Подвал 12",d:"2026-12-26",wd:"СБ",t:"23:00",price:0,left:0,limit:90,lineup:["Nora","Pale"],poster:"alt"},
    {id:5,title:"Последняя ночь года",club:"Кочевники",d:"2026-12-31",wd:"ЧТ",t:"23:30",price:1500,left:212,limit:400,lineup:["Useless Colour","Yuridis","Fines","Quo"],poster:""}
  ],
  // пример рейтинга (на живом сайте – GET /api/app/ranking/clubs: доля гостей с 2+ визитами)
  clubs: [
    {name:"Кочевники",city:"Москва",guests:412,returned:187,addr:"Демо-адрес"},
    {name:"Сфера",city:"Москва",guests:356,returned:142},
    {name:"Подвал 12",city:"Москва",guests:198,returned:71},
    {name:"Мост",city:"Москва",guests:264,returned:84},
    {name:"Северный",city:"Москва",guests:120,returned:31}
  ],
  months:["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],
  day(e){return +e.d.slice(8,10)},
  date(e){return this.day(e)+" "+this.months[+e.d.slice(5,7)-1]},
  price(e){return e.price? e.price.toLocaleString("ru-RU")+" ₽ на входе":"Вход свободный"},
  rate(c){return Math.round(c.returned/c.guests*100)},
  tgIcon:'<svg class="tg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.5 13.2 1.8 11.7c-1-.3-1-1 .2-1.5L20.6 3c.9-.3 1.6.2 1.3 1.3Z"/></svg>',
  qr(el,seed=7){ // детерминированная заглушка QR
    let s=seed,h="";const r=()=>(s=(s*9301+49297)%233280)/233280;
    for(let y=0;y<21;y++)for(let x=0;x<21;x++){
      const f=(a,b)=>x>=a&&x<a+7&&y>=b&&y<b+7, inF=f(0,0)||f(14,0)||f(0,14);
      let d; if(inF){const lx=x<7?x:x-14, ly=y<7?y:y-14; d=lx==0||lx==6||ly==0||ly==6||(lx>1&&lx<5&&ly>1&&ly<5)} else d=r()>.52;
      h+='<span class="'+(d?"d":"")+'"></span>'}
    el.innerHTML=h;
  },
  ripple(n=4){return '<i></i>'.repeat(n)+'<b></b>'}
};
document.addEventListener("DOMContentLoaded",()=>{
  document.querySelectorAll("[data-tg]").forEach(a=>{a.href=KRUG.bot;a.target="_blank";a.rel="noopener"});
  document.querySelectorAll(".qr[data-seed]").forEach(q=>KRUG.qr(q,+q.dataset.seed));
  document.querySelectorAll(".ripple:empty").forEach(r=>r.innerHTML=KRUG.ripple());
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
  document.querySelectorAll(".rv").forEach(x=>io.observe(x));

  // мобильное меню: копия навигации + кнопка бота
  const hw=document.querySelector(".hdr .wrap"), nav=document.querySelector(".hdr .nav");
  if(hw&&nav){
    const b=document.createElement("button");b.className="burger";b.setAttribute("aria-label","Меню");b.setAttribute("aria-expanded","false");b.innerHTML="<i></i><i></i>";
    hw.appendChild(b);
    const m=document.createElement("nav");m.className="mnav";m.setAttribute("aria-label","Меню");
    m.innerHTML=nav.innerHTML+'<a class="btn" href="'+KRUG.bot+'" target="_blank" rel="noopener">'+KRUG.tgIcon+'<span>Открыть бота</span></a>';
    document.body.appendChild(m);
    const set=o=>{document.documentElement.classList.toggle("menu-open",o);b.setAttribute("aria-expanded",o)};
    b.onclick=()=>set(!document.documentElement.classList.contains("menu-open"));
    m.addEventListener("click",e=>{if(e.target.closest("a"))set(false)});
    addEventListener("keydown",e=>{if(e.key==="Escape")set(false)});
  }
  const y=document.querySelector("[data-year]"); if(y) y.textContent=new Date().getFullYear();
});
