(() => {
  const host = document.createElement('div');
  host.id = 'powermag-callback';
  document.body.append(host);
  const root = host.attachShadow({mode:'open'});
  root.innerHTML = `<style>
  :host{font-family:Manrope,Arial,sans-serif;color:#f2f2ed}
  *{box-sizing:border-box}button,input{font:inherit}
  .toggle{position:fixed;right:24px;bottom:24px;width:58px;height:58px;border:0;border-radius:50%;background:#7dff00;color:#101110;display:grid;place-items:center;cursor:pointer;box-shadow:0 0 0 5px #7dff0030;z-index:1000}
  .toggle svg{width:25px;height:25px;fill:currentColor}
  .panel{position:fixed;right:96px;bottom:24px;width:min(280px,calc(100vw - 112px));background:#1b1e19;border:1px solid #394332;border-radius:13px;overflow:hidden;box-shadow:0 8px 32px #0006;z-index:1000}
  [hidden]{display:none!important}.head{background:#7dff00;color:#101110;padding:13px 16px;display:flex;align-items:center;justify-content:space-between;font-size:15px;font-weight:700}
  .close{border:0;background:none;color:inherit;font-size:23px;cursor:pointer}
  form{padding:16px}label{display:block;font-size:13px;color:#d5d8d0}
  input[type=tel]{width:100%;margin:6px 0 12px;padding:8px 0;background:transparent;color:white;border:0;border-bottom:1px solid #747b6d;font-size:19px;outline-color:#7dff00}
  .consent{display:flex;gap:7px;align-items:flex-start;font-size:11px;line-height:1.4;color:#bcc2b6}.consent input{accent-color:#7dff00;margin:2px 0 0}
  a{color:#baff75}.submit{width:100%;margin-top:12px;padding:11px;border:0;border-radius:9px;background:#7dff00;color:#101110;font-weight:700;cursor:pointer}
  .submit:disabled{opacity:.55;cursor:wait}.status{font-size:12px;line-height:1.4;margin:9px 0 0;color:#cbd5c0}
  @media(max-width:520px){.toggle{right:18px;bottom:18px}.panel{right:18px;bottom:90px;width:min(280px,calc(100vw - 36px))}}
  </style>
  <button class="toggle" aria-label="Замовити дзвінок" aria-expanded="false" aria-controls="callback-panel"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.3 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.8 21 3 13.2 3 3.7c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1z"/></svg></button>
  <section class="panel" id="callback-panel" hidden><div class="head">Ми передзвонимо вам<button type="button" class="close" aria-label="Закрити">×</button></div>
  <form><label for="callback-phone">Номер телефону</label><input id="callback-phone" type="tel" autocomplete="tel" placeholder="+380 XX XXX XX XX" required maxlength="20">
  <label class="consent"><input type="checkbox" required><span>Погоджуюся на обробку номера для зворотного дзвінка. <a href="/privacy.html" target="_blank" rel="noopener">Політика конфіденційності</a></span></label>
  <button class="submit" type="submit">Очікую дзвінка</button><p class="status" role="status"></p></form></section>`;
  const toggle=root.querySelector('.toggle'), panel=root.querySelector('.panel'), form=root.querySelector('form'), phone=root.querySelector('#callback-phone'), status=root.querySelector('.status'), submit=root.querySelector('.submit');
  function open(value){panel.hidden=!value;toggle.setAttribute('aria-expanded',String(value));if(value)phone.focus();else toggle.focus();}
  toggle.onclick=()=>open(panel.hidden);
  root.querySelector('.close').onclick=()=>open(false);
  root.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)open(false)});
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    const rawDigits=phone.value.replace(/\D/g,'');
    const digits=/^0\d{9}$/.test(rawDigits) ? '38'+rawDigits : rawDigits;
    if(!/^380\d{9}$/.test(digits)){status.textContent='Вкажіть номер у форматі +380 XX XXX XX XX.';return;}
    submit.disabled=true;status.textContent='Надсилаємо…';
    try{
      const response=await fetch('https://powermag-orders-api.onrender.com/api/callback',{method:'POST',headers:{'content-type':'text/plain;charset=UTF-8'},body:JSON.stringify({phone:'+'+digits,consent:true})});
      const result=await response.json();
      if(!response.ok||!result.ok)throw new Error('send_failed');
      form.reset();status.textContent='Дякуємо! Ми вам зателефонуємо.';
    }catch{status.textContent='Не вдалося надіслати запит. Спробуйте пізніше.';}
    finally{submit.disabled=false;}
  });
})();

