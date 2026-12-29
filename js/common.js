/**
 * DevToolsHelm – shared client helpers
 * All tools run in the browser. No data is uploaded.
 */
(function () {
  "use strict";
  async function copy(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) {}
    var area=document.createElement("textarea");
    area.value=text;
    area.setAttribute("readonly","");
    area.className="copy-temp";
    document.body.appendChild(area);
    area.select();
    var ok=false;
    try {ok=document.execCommand("copy");} catch(e){}
    area.remove();
    return ok;
  }
  function connect(btn,getText) {
    var original=btn.textContent,timer;
    btn.addEventListener("click",async function(){
      var text=getText();
      var ok=await copy(text);
      clearTimeout(timer);
      var parent=btn.parentElement;
      var previous=parent.querySelector("[data-copy-fallback]");
      if(previous)previous.remove();
      btn.textContent=ok?"Copied":"Copy manually";
      if(!ok) {
        var input=document.createElement("input");
        input.type="text";
        input.readOnly=true;
        input.value=text;
        input.setAttribute("data-copy-fallback","");
        input.setAttribute("aria-label","Copy this value manually");
        parent.appendChild(input);
        input.focus();
        input.select();
      } else btn.focus();
      timer=setTimeout(function(){btn.textContent=original;},1800);
    });
  }
  document.querySelectorAll("[data-copy-link]").forEach(function(btn){
    connect(btn,function(){return window.location.href;});
  });
  document.querySelectorAll("[data-sample]").forEach(function(btn){
    btn.addEventListener("click",function(){
      var app=btn.closest(".tool-app");
      if(!app)return;
      var field=app.querySelector("textarea[name='text'], textarea[name='input'], input[name='value'], input[name='input']");
      if(field){
        field.value=app.getAttribute("data-sample-text")||"";
        var pattern=app.querySelector('input[name="pattern"]');
        if(pattern)pattern.value="cat";
        field.focus();
      }
    });
  });
  document.querySelectorAll(".tool-app [data-out]").forEach(function(out){
    var row=document.createElement("div");
    row.className="copy-result";
    var btn=document.createElement("button");
    btn.type="button";
    btn.className="secondary";
    btn.textContent="Copy result";
    row.appendChild(btn);
    row.hidden=true;
    out.insertAdjacentElement("afterend",row);
    connect(btn,function(){return out.textContent;});
    new MutationObserver(function(){
      row.hidden=!(out.classList.contains("ok") && out.textContent);
    }).observe(out,{attributes:true,childList:true,characterData:true,subtree:true});
  });
})();
