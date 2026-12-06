document.getElementById("f").addEventListener("submit",()=>setTimeout(()=>{
 const o=document.getElementById("out");if(!window.JK_API||!o.querySelector("h2"))return;
 const box=document.createElement("div");box.className="card";
 box.innerHTML='<h2 style="margin-top:.2em">Ask Claude about this chart</h2><p class="mut small">Claude explains only the values calculated on this page. It cannot change the calculations.</p><label>Your question<input id="aq" maxlength="200" placeholder="For example: what should I focus on this month?"></label><button type="button" id="ab">Ask Claude</button><div id="ar" class="small" style="white-space:pre-wrap;margin-top:10px"></div>';
 const t=o.querySelector("#todo");t?t.after(box):o.prepend(box);
 const sum=()=>[...o.children].map(e=>{if(e===box||e.id==="todo")return"";
  if(e.tagName==="H2")return"\n## "+e.textContent;
  if(e.classList.contains("sc"))return[...e.querySelector("table").rows].map(r=>[...r.cells].map(c=>c.innerText.replace(/\s+/g," ").trim()).join(" | ")).join("\n");
  if(e.tagName==="ARTICLE")return e.innerText;return""}).join("\n").slice(0,14000);
 box.querySelector("#ab").onclick=async()=>{const btn=box.querySelector("#ab"),out=box.querySelector("#ar");btn.disabled=true;out.textContent="Asking Claude...";
  try{const r=await fetch(window.JK_API,{method:"POST",headers:{"Content-Type":"application/json","x-app-token":window.JK_TOKEN||""},body:JSON.stringify({chart:sum(),question:box.querySelector("#aq").value.trim(),name:document.getElementById("n").value.trim()})});
   const j=await r.json();out.textContent=j.answer||j.error||"No answer.";}catch(e){out.textContent="Could not reach the Claude proxy. Check your connection and the JK_API address."}
  btn.disabled=false}},0));
