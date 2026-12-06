// Set JK_API to your deployed proxy URL (see proxy/README). Leave empty to hide the Ask Claude card.
window.JK_API="";
window.JK_TOKEN="";
const b64=b=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(",")[1]);r.onerror=rej;r.readAsDataURL(b)});
window.nativeSaver=async()=>({save:async({filename,data})=>{
 const P=window.Capacitor&&window.Capacitor.Plugins;
 if(P&&P.Filesystem&&P.Share){const f=await P.Filesystem.writeFile({path:filename,data:await b64(data),directory:"CACHE"});await P.Share.share({title:filename,url:f.uri,dialogTitle:"Save or share your PDF"});return}
 const a=document.createElement("a");a.href=URL.createObjectURL(data);a.download=filename;document.body.appendChild(a);a.click();a.remove()}});
