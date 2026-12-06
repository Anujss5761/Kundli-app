const SYSTEM="You explain Vedic astrology charts in plain language. Use ONLY the chart data provided and never invent placements, dates, percentages or numbers. If the data does not answer the question, say so. Present astrology as tradition and tendency, not fact or prediction. Give no medical, legal or financial advice, and never tell the user to quit a job or end a relationship. Keep answers under 250 words.";
export default{async fetch(req,env){
 const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"content-type,x-app-token","Access-Control-Allow-Methods":"POST,OPTIONS"},js={...cors,"content-type":"application/json"};
 if(req.method==="OPTIONS")return new Response(null,{headers:cors});
 if(req.method!=="POST")return new Response("POST only",{status:405,headers:cors});
 if(env.APP_TOKEN&&req.headers.get("x-app-token")!==env.APP_TOKEN)return new Response(JSON.stringify({error:"Unauthorized"}),{status:401,headers:js});
 let b;try{b=await req.json()}catch{return new Response(JSON.stringify({error:"Bad request"}),{status:400,headers:js})}
 const chart=String(b.chart||"").slice(0,14000),q=String(b.question||"").trim().slice(0,300)||"Give me a short overview of this chart.";
 const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":env.ANTHROPIC_API_KEY,"anthropic-version":"2023-06-01"},
  body:JSON.stringify({model:env.MODEL||"claude-sonnet-5-5",max_tokens:900,system:SYSTEM,messages:[{role:"user",content:"Chart data calculated by software (treat as ground truth):\n"+chart+"\n\nQuestion: "+q}]})});
 const j=await r.json(),answer=(j.content||[]).filter(x=>x.type==="text").map(x=>x.text).join("\n");
 return new Response(JSON.stringify(r.ok?{answer}:{error:(j.error&&j.error.message)||"Claude API error"}),{status:r.ok?200:502,headers:js})}}
