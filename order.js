function extras(info){
  const main=document.querySelector("main");
  // الساندوتش يميل بجنب مع الماوس أو الصباع
  const imgs=[...main.querySelectorAll("section")].filter(s=>["برجر","ساندوتشات"].includes(s.querySelector("h2").textContent)).flatMap(s=>[...s.querySelectorAll("article img")]);
  imgs.push(document.querySelector("#open .plate"));
  imgs.forEach(el=>{
    let t;
    const tilt=e=>{clearTimeout(t);const r=el.getBoundingClientRect();el.style.transition="transform .35s ease";el.style.transform=`translateY(-8px) rotate(${e.clientX<r.left+r.width/2?-5:5}deg) scale(1.05)`};
    const back=()=>{t=setTimeout(()=>el.style.transform="",300)};
    el.addEventListener("pointermove",tilt);el.addEventListener("pointerdown",tilt);
    ["pointerleave","pointerup","pointercancel"].forEach(n=>el.addEventListener(n,back));
  });
  // الطلب على الواتساب
  const cart=new Map();
  document.body.insertAdjacentHTML("beforeend",`<button id="cartbtn" hidden></button><dialog id="cart"><h2>طلبك</h2><div id="lines"></div><input id="cn" placeholder="الاسم"><input id="ca" placeholder="العنوان أو استلام من المكان"><textarea id="co" placeholder="ملاحظات (مثلاً نوع الصوص)"></textarea><button id="send">ابعت الطلب على واتساب</button><button id="close">كمّل اختيار</button></dialog>`);
  const $=s=>document.querySelector(s), total=()=>[...cart.values()].reduce((s,x)=>s+x.q*x.p,0);
  const draw=()=>{
    const n=[...cart.values()].reduce((s,x)=>s+x.q,0);
    $("#cartbtn").hidden=!n; $("#cartbtn").textContent=`الطلب (${n}) بإجمالي ${total()} جنيه`;
    $("#lines").innerHTML=[...cart].map(([k,x])=>`<div class="line" data-k="${esc(k)}"><bdi>${esc(k)}</bdi><button data-d="-1">−</button><b>${x.q}</b><button data-d="1">+</button></div>`).join("")+`<p>الإجمالي: ${total()} جنيه (من غير التوصيل)</p>`;
  };
  main.addEventListener("click",e=>{
    const b=e.target.closest("button.price"); if(!b)return;
    const x=cart.get(b.dataset.n)||{q:0,p:+b.dataset.p}; x.q++; cart.set(b.dataset.n,x); draw();
    b.animate([{transform:"scale(1)"},{transform:"scale(1.3)"},{transform:"scale(1)"}],300);
  });
  $("#lines").onclick=e=>{
    const d=+e.target.dataset.d; if(!d)return;
    const k=e.target.parentElement.dataset.k, x=cart.get(k); x.q+=d; if(!x.q)cart.delete(k); draw();
    if(!cart.size)$("#cart").close();
  };
  $("#cartbtn").onclick=()=>$("#cart").showModal();
  $("#close").onclick=()=>$("#cart").close();
  $("#send").onclick=()=>{
    const num=String(info.whatsapp||info.phone).replace(/\D/g,"").replace(/^0(?!0)/,"20");
    const text=["طلب جديد من المنيو:",...[...cart].map(([k,x])=>`${x.q} × ${k} = ${x.q*x.p}`),`الإجمالي: ${total()} جنيه`,`الاسم: ${$("#cn").value}`,`العنوان: ${$("#ca").value}`,`ملاحظات: ${$("#co").value}`].join("\n");
    const url=`https://wa.me/${num}?text=${encodeURIComponent(text)}`;
    if(!window.open(url,"_blank")) location.href=url;
  };
}
