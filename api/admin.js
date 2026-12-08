const crypto = require("crypto");
const OWNER=process.env.GITHUB_OWNER||"Dahvidh";
const REPO=process.env.GITHUB_REPO||"Fbmmc-";
const BRANCH=process.env.GITHUB_BRANCH||"main";
const FILE_PATH="content/site.json";
const COOKIE="fbmmc_admin";
function sign(value){return crypto.createHmac("sha256",process.env.SESSION_SECRET||"").update(value).digest("base64url");}
function makeToken(){const exp=Buffer.from(String(Date.now()+8*60*60*1000)).toString("base64url");return exp+"."+sign(exp);}
function isAuthenticated(req){const raw=(req.headers.cookie||"").split(";").map(x=>x.trim()).find(x=>x.startsWith(COOKIE+"="))?.slice(COOKIE.length+1);if(!raw||!process.env.SESSION_SECRET)return false;const [exp,sig]=raw.split(".");if(!exp||!sig)return false;const expected=sign(exp),a=Buffer.from(sig),b=Buffer.from(expected);if(a.length!==b.length||!crypto.timingSafeEqual(a,b))return false;return Number(Buffer.from(exp,"base64url").toString())>Date.now();}
function setCookie(res,value,maxAge){res.setHeader("Set-Cookie",COOKIE+"="+value+"; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age="+maxAge);}
function send(res,status,data){res.statusCode=status;res.setHeader("Content-Type","application/json; charset=utf-8");res.setHeader("Cache-Control","no-store");res.end(JSON.stringify(data));}
function sameOrigin(req){const origin=req.headers.origin;if(!origin)return true;try{return new URL(origin).host===req.headers.host;}catch{return false;}}
async function github(path,options={}){if(!process.env.GITHUB_TOKEN)throw new Error("GITHUB_TOKEN is not configured in Vercel. Add a fine-grained token with Contents read/write access to this repository.");const response=await fetch("https://api.github.com"+path,{...options,headers:{Accept:"application/vnd.github+json",Authorization:"Bearer "+process.env.GITHUB_TOKEN,"X-GitHub-Api-Version":"2022-11-28",...(options.headers||{})}});const data=await response.json().catch(()=>({}));if(!response.ok)throw new Error(data.message||"GitHub API error ("+response.status+")");return data;}
async function readContent(){const url="https://raw.githubusercontent.com/"+OWNER+"/"+REPO+"/"+BRANCH+"/"+FILE_PATH;const response=await fetch(url,{cache:"no-store"});if(response.ok)return await response.json();const file=await github("/repos/"+OWNER+"/"+REPO+"/contents/"+FILE_PATH+"?ref="+encodeURIComponent(BRANCH));return JSON.parse(Buffer.from(file.content,"base64").toString("utf8"));}
module.exports=async function(req,res){
 const action=(req.query&&req.query.action)||"content";
 try{
  if(req.method==="GET"&&action==="content"){const data=await readContent();res.setHeader("Cache-Control","public, s-maxage=60, stale-while-revalidate=300");return send(res,200,data);}
  if(req.method==="GET"&&action==="me")return send(res,200,{authenticated:isAuthenticated(req)});
  if((req.method==="POST"||req.method==="PUT")&&!sameOrigin(req))return send(res,403,{error:"Cross-origin request blocked."});
  if(req.method==="POST"&&action==="login"){
   if(!process.env.ADMIN_PASSWORD||!process.env.SESSION_SECRET)return send(res,503,{error:"Admin access is not configured. Add ADMIN_PASSWORD and SESSION_SECRET in Vercel."});
   const supplied=Buffer.from(String((req.body&&req.body.password)||"")),expected=Buffer.from(process.env.ADMIN_PASSWORD);
   if(supplied.length!==expected.length||!crypto.timingSafeEqual(supplied,expected))return send(res,401,{error:"Incorrect administrator password."});
   setCookie(res,makeToken(),28800);return send(res,200,{authenticated:true});
  }
  if(req.method==="POST"&&action==="logout"){setCookie(res,"",0);return send(res,200,{ok:true});}
  if(req.method==="PUT"&&action==="content"){
   if(!isAuthenticated(req))return send(res,401,{error:"Your admin session has expired. Sign in again."});
   if(!req.body||typeof req.body!=="object"||Array.isArray(req.body))return send(res,400,{error:"Invalid content payload."});
   const current=await github("/repos/"+OWNER+"/"+REPO+"/contents/"+FILE_PATH+"?ref="+encodeURIComponent(BRANCH));
   const content=Buffer.from(JSON.stringify({...req.body,lastUpdated:new Date().toISOString().slice(0,10)},null,2)+"\n").toString("base64");
   await github("/repos/"+OWNER+"/"+REPO+"/contents/"+FILE_PATH,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:"Update FBMMC website content",content,sha:current.sha,branch:BRANCH})});
   return send(res,200,{ok:true,message:"Content saved to GitHub. Vercel deployment will start automatically."});
  }
  return send(res,405,{error:"Method not allowed."});
 }catch(error){return send(res,500,{error:error.message||"Unexpected server error."});}
};