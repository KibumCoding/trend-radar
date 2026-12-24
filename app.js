const D=window.DATA,H=document.documentElement.dataset,R=H.root,$=(s)=>document.querySelector(s);
const el=(t,a={},...k)=>{const e=document.createElement(t);for(const[x,v]of Object.entries(a))x==="on"?e.addEventListener("click",v):v!=null&&e.setAttribute(x,v);e.append(...k.flat().filter(v=>v!=null&&v!==false));return e};
const num=(n)=>n==null?"–":Intl.NumberFormat("en",{notation:"compact",maximumFractionDigits:1}).format(n);
const V={make:"Make it now",maybe:"Maybe",wait:"Too early",skip:"Too late"},SPAN={day:"Today",week:"This week",month:"This month",year:"This year"},DAYS={day:1,week:7,month:31,year:365};
const STATE={open:["Room to join","good"],owned:["One game owns it","bad"],crowded:["Too crowded","mid"]};
const slug=(s)=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),yt=(q)=>"https://www.youtube.com/results?search_query="+encodeURIComponent(q);
const to=(p)=>R+p+"/index.html",memeUrl=(m)=>to("meme/"+slug(m.name)),nicheUrl=(n)=>to("niche/"+slug(n.name));
const ext=(href,a,...k)=>el("a",{href,target:"_blank",rel:"noopener noreferrer",...a},...k),place=(g)=>"https://www.roblox.com/games/"+Number(g.place);
// Meme picture first, then a video picture, then a game icon, then just the name.
const pic=(m)=>{const src=[m.pic,m.video&&/^[\w-]{11}$/.test(m.video)?`https://i.ytimg.com/vi/${m.video}/hqdefault.jpg`:null,m.icon,m.games?.[0]?.icon].filter(Boolean);
 const word=()=>el("div",{class:"pic word"},m.name);if(!src.length)return word();
 const i=el("img",{class:"pic",src:src.shift(),alt:"",loading:"lazy",referrerpolicy:"no-referrer"});i.onerror=()=>src.length?i.src=src.shift():i.replaceWith(word());return i};
const icon=(g)=>g.icon?el("img",{src:g.icon,alt:"",loading:"lazy"}):el("span",{class:"ph"});
const games=(n)=>n>=40?"40+ games":n===1?"1 game":`${n} games`,tag=(m)=>el("span",{class:"tag "+m.verdict},V[m.verdict]),stag=(n)=>el("span",{class:"tag "+STATE[n.state][1]},STATE[n.state][0]);
const rival=(v)=>el("span",{class:"tag "+({Low:"good",Medium:"mid",High:"bad"})[v]},v);
const trend=(t)=>el("span",{class:t==="Rising"?"up":t==="Fading"?"down":""},({Rising:"↑ ",Fading:"↓ ",Steady:"→ "}[t]??"")+t);
const nname=(n)=>n.kind==="word"?`"${n.name[0].toUpperCase()+n.name.slice(1)}" games`:n.name;
let span="week",gspan="month",only="all";
const seen=(m,s=span)=>m.spans[s]?.views??null,byViews=(a,b)=>(seen(b)??-1)-(seen(a)??-1);
const keep=()=>{const y=scrollY,x=[...document.querySelectorAll(".strip")].map(s=>s.scrollLeft);draw();document.querySelectorAll(".strip").forEach((s,i)=>s.scrollLeft=x[i]??0);scrollTo(0,y)};
const seg=(cur,set)=>el("div",{class:"seg",role:"group","aria-label":"Time"},Object.entries(SPAN).map(([k,t])=>el("button",{type:"button","aria-pressed":String(cur===k),on:()=>{set(k);keep()}},t)));
const segM=()=>seg(span,k=>{span=k}),segG=()=>seg(gspan,k=>{gspan=k});
const head=(h,p,...x)=>el("div",{class:"top"},el("div",{},el("h2",{},h),p?el("p",{class:"dim"},p):null),...x);
const more=(p,t)=>el("a",{class:"link",href:to(p)},t);
const page=(h,p)=>el("div",{class:"pagehead"},el("h1",{},h),el("p",{},p)),wrap=(...k)=>el("div",{class:"wrap"},...k),sec=(...k)=>el("section",{class:"s"},...k);
const fact=(k,v)=>el("div",{},el("dt",{},k),el("dd",{},v));
const facts=(m)=>el("dl",{class:"facts"},fact("Views this week",num(m.views)),fact("Trend",trend(m.trend)),fact("Games made",games(m.count)),fact("Competition",rival(m.rivals)));
function rows(list){const max=Math.max(1000,...D.memes.map(m=>seen(m)??0));
 return el("div",{class:"table"},el("div",{class:"row head"},["#","","Meme","How trendy","Games made","Competition","Verdict"].map(t=>el("span",{},t))),
 list.map((m,i)=>{const v=seen(m),hot=v?Math.min(100,Math.max(1,Math.round(100*(Math.log10(1+v)-2)/(Math.log10(1+max)-2)))):0;
  return el("a",{class:"row",href:memeUrl(m)},el("span",{class:"n"},i+1),el("div",{class:"clip"},pic(m)),el("div",{class:"t"},el("h3",{},m.name),el("span",{class:"dim"},trend(m.trend))),
   el("div",{class:"c1"},el("span",{class:"big"},v==null?"No data":num(v)+" views"),el("div",{class:"bar"},el("i",{style:`width:${hot}%`})),el("span",{class:"dim"},`Trendy ${hot}/100`)),
   el("div",{class:"c2"},el("span",{class:"big"},games(m.count)),el("div",{class:"dim"},num(m.players)+" playing now")),el("div",{class:"c3"},rival(m.rivals),el("span",{class:"dim"}," competition")),el("div",{class:"v"},tag(m)))}))}
const age=(d)=>d==null?"":d<=1?"made today":d<60?`${d} days old`:d<730?`${Math.round(d/30)} months old`:`${Math.floor(d/365)} years old`;
const line=(g,total)=>el("li",{},ext(place(g),{class:"g",title:g.name},icon(g),el("div",{style:"min-width:0"},el("b",{},g.name),el("span",{class:"dim"},[age(g.age),g.likes?g.likes+"% like it":null].filter(Boolean).join(" · "))),el("div",{class:"p"},num(g.players),el("div",{class:"dim",style:"font-weight:400"},Math.round(100*g.players/total)+"%"))));
const share=(n)=>el("div",{},el("div",{class:"share",role:"img","aria-label":`Biggest game has ${n.share}% of the players`},n.all.slice(0,12).map(g=>el("i",{style:`flex:${Math.max(1,g.players)}`}))),el("span",{class:"dim"},`Biggest game has ${n.share}% of the players`));
const niche=(n,k=5)=>el("article",{class:"card niche "+n.state},el("div",{class:"in"},stag(n),el("h3",{},el("a",{href:nicheUrl(n),style:"color:inherit;text-decoration:none"},nname(n))),el("p",{class:"dim"},`${n.games} top games, ${n.fresh} new · ${num(n.players)} playing`),share(n),el("ul",{class:"list"},n.all.slice(0,k).map(g=>line(g,n.players))),n.all.length>k?el("p",{style:"margin-top:10px"},el("a",{class:"link",href:nicheUrl(n)},`See all ${n.all.length} games`)):null));
const gameCard=(g)=>ext(place(g),{class:"card sq"},pic(g),el("div",{class:"in"},el("h3",{},g.name),el("p",{class:"big"},num(g.players)+" playing"),el("p",{class:"dim"},[age(g.age),g.type,g.likes?g.likes+"% like it":null].filter(Boolean).join(" · "))));
const late=(m)=>el("a",{class:"card",href:memeUrl(m)},pic(m),el("div",{class:"in"},tag(m),el("h3",{},m.name),el("p",{class:"dim"},m.why),el("p",{class:"big",style:"margin-top:8px"},`${games(m.count)}, ${num(m.players)} playing`)));
const newGames=(k)=>{const l=D.hot.filter(g=>g.age<=DAYS[gspan]).slice(0,k);return l.length?el("div",{class:"grid"},l.map(gameCard)):el("p",{class:"empty"},`No game made ${SPAN[gspan].toLowerCase()} is on the Roblox charts yet. Try a longer time.`)};
// ---- the picker: a meme (or none) and a niche make one game plan ----
const NONE="no meme",of=(s)=>D.niches.filter(n=>n.state===s),planOf=(m,n)=>D.plans[`${m??NONE} + ${n}`];
const goodMemes=D.memes.filter(m=>D.niches.some(n=>planOf(m.name,n.name))),room=of("open").filter(n=>[null,...goodMemes.map(m=>m.name)].some(m=>planOf(m,n.name)));
const asked=new URLSearchParams(location.search);
let cur=D.pick?{...D.pick}:null;
if(cur&&asked.get("niche")){const n=room.find(x=>slug(x.name)===asked.get("niche")),m=goodMemes.find(x=>slug(x.name)===asked.get("meme"));if(n&&(m||asked.get("meme")==="none"))cur={meme:m?.name??null,niche:n.name}}
const P=D.pick&&planOf(D.pick.meme,D.pick.niche),PM=D.pick&&D.memes.find(m=>m.name===D.pick.meme),PN=D.pick&&D.niches.find(n=>n.name===D.pick.niche);
const pickUrl=(m,n)=>to("pick")+`?meme=${m?slug(m):"none"}&niche=${slug(n)}`;
// Saved picks live only in this browser. The whole plan is kept, so it stays after the site updates.
const SAVE="trend-radar-picks";
const saved=()=>{try{const l=JSON.parse(localStorage.getItem(SAVE));return Array.isArray(l)?l.filter(x=>x&&x.title&&x.niche):[]}catch{return[]}};
const store=(l)=>{try{localStorage.setItem(SAVE,JSON.stringify(l));return true}catch{return false}};
const isSaved=(c)=>saved().some(x=>x.meme===c.meme&&x.niche===c.niche);
const bet=(m)=>!m?["mid","No meme boost"]:m.verdict==="make"?["good","Strong bet"]:["mid","Riskier bet"];
const why=(m=PM,n=PN)=>el("ul",{class:"why"},m?el("li",{},el("b",{},m.verdict==="make"?"The meme is wanted. ":"The meme is a maybe. "),`${num(m.views)} views this week, ${games(m.count)} on Roblox. ${m.verdict==="make"?"":m.why}`):el("li",{},el("b",{},"No meme. "),"It will not go out of date, but nothing brings players in for free."),
 el("li",{},el("b",{},"New games get in. "),`${n.fresh} of the ${n.games} top ${nname(n)}${n.kind==="word"?"":" games"} are under 45 days old. A typical new one has ${num(n.newMedian)} playing.`),
 el("li",{},el("b",{},"No game owns it. "),`The biggest one has ${n.share}% of the players.`));
const icons4=(n)=>el("div",{class:"icons4"},n.all.slice(0,4).map(icon));
function hero(){if(!P)return wrap(page("What Roblox game should you make right now?","Nothing has both demand and room today. Check back after the next update."));const mm=D.memes.filter(m=>(m.verdict==="make"||m.verdict==="maybe")&&m!==PM).slice(0,1),nn=of("open").filter(n=>n!==PN).slice(0,1);
 const mc=(m,t)=>el("a",{href:memeUrl(m)},el("div",{class:"clip"},pic(m)),el("div",{},el("div",{class:"dim"},t),el("h3",{},m.name),el("div",{class:"dim"},`${num(m.views)} views this week · ${games(m.count)}`)));
 const nc=(n,t)=>el("a",{href:nicheUrl(n)},icons4(n),el("div",{},el("div",{class:"dim"},t),el("h3",{class:"nm"},nname(n)),el("div",{class:"dim"},`${n.games} top games, ${n.fresh} new · ${num(n.players)} playing`)));
 return el("div",{class:"hero"},wrap(el("h1",{},"What Roblox game should you make right now?"),el("p",{class:"sub"},"One pick from the memes people watch and the niches that still have room."),
  el("div",{class:"now"},el("article",{class:"pick"},el("a",{href:to("pick"),"aria-label":P.title},PM?pic(PM):icons4(PN)),el("div",{class:"in"},el("span",{class:"tag make"},"Our pick"),el("h2",{},P.title),el("p",{},P.pitch),why(),el("div",{class:"btns"},el("a",{class:"btn",href:to("pick")},"See the full plan"),el("a",{class:"btn alt",href:to("pick")+"#mix"},"Pick my own")))),
   el("div",{class:"next"},PM?mc(PM,"Best meme"):null,nc(PN,"Best niche"),mm.map(m=>mc(m,"Next best meme")),nn.map(n=>nc(n,"Next best niche"))))))}
const views={
 home:()=>[hero(),wrap(
  sec(head("Memes people are watching","Views on videos posted in the time you pick.",segM()),rows([...D.memes].sort(byViews).slice(0,6)),el("p",{style:"margin-top:16px"},more("memes","See all memes"))),
  sec(head("Niches with room to join","Mostly new games, and no single game holds more than half of the players.",more("niches","See all niches")),el("div",{class:"two"},of("open").slice(0,2).map(n=>niche(n,4)))),
  sec(head("New Roblox games blowing up","Made in the time you pick, with the most players right now.",segG()),newGames(4),el("p",{style:"margin-top:16px"},more("games","See more new games"))),
  sec(head("Too late to join","The good spots are taken, or people already moved on.",more("too-late","See the full list")),el("div",{class:"grid"},D.memes.filter(m=>m.verdict==="skip").slice(0,4).map(late))))],
 pick:()=>{if(!cur||!P)return[wrap(page("No clear pick right now","Nothing has both demand and room. Check back after the next update."))];
  const n=D.niches.find(x=>x.name===cur.niche),m=D.memes.find(x=>x.name===cur.meme)??null,p=planOf(cur.meme,cur.niche),b=bet(m),ours=cur.meme===D.pick.meme&&cur.niche===D.pick.niche,mine=saved();
  const set=(c)=>{cur={...cur,...c};history.replaceState(null,"",pickUrl(cur.meme,cur.niche));keep()};
  const opt=(on,press,...k)=>el("button",{type:"button",class:"opt","aria-pressed":String(on),on:press},...k);
  const mix=el("div",{class:"panel",id:"mix"},
   el("h3",{class:"step"},"1. Pick a meme"),el("div",{class:"opts strip"},goodMemes.map(x=>opt(cur.meme===x.name,()=>set({meme:x.name}),pic(x),el("span",{},el("b",{class:"cap"},x.name),el("span",{class:"dim"},`${num(x.views)} views, ${games(x.count)}`)))),opt(cur.meme===null,()=>set({meme:null}),el("div",{class:"pic word"},"No meme"),el("span",{},el("b",{},"No meme"),el("span",{class:"dim"},"Just the niche")))),
   el("h3",{class:"step"},"2. Pick a niche"),el("div",{class:"opts strip"},room.map(x=>opt(cur.niche===x.name,()=>set({niche:x.name}),icons4(x),el("span",{},el("b",{class:"nm"},nname(x)),el("span",{class:"dim"},`${x.fresh} of ${x.games} new, top game ${x.share}%`))))));
  const on=isSaved(cur),save=el("button",{type:"button",class:"btn"+(on?" alt":""),"aria-pressed":String(on),on:()=>{const l=saved().filter(x=>!(x.meme===cur.meme&&x.niche===cur.niche));if(!on)l.unshift({...cur,...p});if(!store(l))alert("This browser is blocking saves. Copy the link instead.");keep()}},on?"Saved. Remove it":"Save this pick");
  const plan=p?el("div",{class:"plan"},el("div",{},el("div",{class:"btns"},ours?el("span",{class:"tag make"},"Our pick"):null,el("span",{class:"tag "+b[0]},b[1])),el("h2",{class:"ptitle"},p.title),el("p",{class:"pitch"},p.pitch),why(m,n),el("div",{class:"btns"},save,ours?null:el("button",{type:"button",class:"btn alt",on:()=>set({...D.pick})},"Back to our pick")),el("p",{class:"dim",style:"margin-top:14px"},m?.person?"This meme may use a real person. Make your own character and name.":"A bet, not a promise. Use your own character, name and art.")),
    el("div",{},el("div",{class:"panel"},el("h3",{class:"nm"},"How it plays"),el("ol",{class:"steps"},p.steps.map(s=>el("li",{},el("span",{},s))))),el("div",{class:"panel",style:"margin-top:18px"},el("h3",{class:"nm"},"Build it in a week"),el("ol",{class:"steps"},p.build.map(s=>el("li",{},el("span",{},s))))))):el("p",{class:"empty"},"No plan for this mix yet. Try another niche.");
  return[wrap(page("What to make","Pick a meme and a niche. You get a game plan with the real numbers behind it. Our pick is already chosen."),mine.length?el("section",{class:"s",style:"padding-top:26px"},head("Your saved picks","Saved only in this browser."),el("div",{class:"opts"},mine.map(x=>{const live=planOf(x.meme,x.niche)&&D.niches.some(k=>k.name===x.niche&&k.state==="open");return el("div",{class:"mine"},el("b",{},x.title),el("span",{class:"dim cap"},`${x.meme??"No meme"} + ${x.niche}`),live?el("button",{type:"button",class:"textbtn",on:()=>set({meme:x.meme,niche:x.niche})},"Open"):el("span",{class:"tag bad"},"No longer a good mix"),el("button",{type:"button",class:"textbtn","aria-label":"Remove "+x.title,on:()=>{store(saved().filter(y=>!(y.meme===x.meme&&y.niche===x.niche)));keep()}},"Remove"))}))):null,
   el("div",{style:"height:26px"}),mix,el("div",{style:"height:34px"}),plan,
   sec(head("Games you would compete with","Play these first. Yours must do one thing better."),el("div",{class:"two"},niche(n,8),m?el("div",{},el("a",{class:"card",href:memeUrl(m)},pic(m),el("div",{class:"in"},tag(m),el("h3",{},m.name),el("p",{},m.what),facts(m)))):null)))]},
 memes:()=>{const l=D.memes.filter(m=>only==="all"||m.verdict===only).sort(byViews);
  return[wrap(page("Meme rankings","Views on videos posted in the time you pick, how many Roblox games exist, and if you should join."),sec(el("div",{class:"top"},segM(),el("div",{class:"seg wrapseg",role:"group","aria-label":"Verdict"},[["all","All"],...Object.entries(V)].map(([k,t])=>el("button",{type:"button","aria-pressed":String(only===k),on:()=>{only=k;keep()}},`${t} (${k==="all"?D.memes.length:D.memes.filter(m=>m.verdict===k).length})`)))),l.length?rows(l):el("p",{class:"empty"},"No meme has this verdict right now.")))]},
 niches:()=>[wrap(page("Roblox niches",`Every niche below is made of real games from the ${D.scanned} on the Roblox charts. Tap a game to open it on Roblox.`),
  sec(head("Room to join","10 top games or fewer, at least half are new, and no game holds more than half of the players. Best one first."),of("open").length?el("div",{class:"two"},of("open").map(n=>niche(n))):el("p",{class:"empty"},"No niche passes all the rules right now.")),
  sec(head("One game owns it","The biggest game holds more than half of the players. Hard to win."),el("div",{class:"two"},of("owned").map(n=>niche(n,4)))),
  sec(head("Too crowded","Many strong games, and few new ones get in."),el("div",{class:"two"},of("crowded").map(n=>niche(n,4)))))],
 games:()=>[wrap(page("New Roblox games blowing up","Made in the time you pick, with the most players right now."),sec(segG(),el("div",{style:"height:16px"}),newGames(40)))],
 "too-late":()=>[wrap(page("Too late to join","Skip these. The good spots are taken, or people already moved on."),sec(head("Memes"),el("div",{class:"grid"},D.memes.filter(m=>m.verdict==="skip").map(late))),sec(head("Niches one game owns"),el("div",{class:"two"},of("owned").map(n=>niche(n,3)))),sec(head("Niches with too many games"),el("div",{class:"two"},of("crowded").map(n=>niche(n,3)))))],
 how:()=>[wrap(page("How it works","The same simple rules for every meme and niche. They are a rule of thumb, not a promise."),
  sec(head("Meme verdicts"),el("div",{class:"how"},[["make","100K+ views this week, players search it on Roblox, 10 games or fewer, and new ones exist."],["maybe","Good views, but some strong games exist or Roblox players are not searching for it yet."],["wait","Under 10K views this week. Not enough people care yet."],["skip","Over 20 games or 10K players already, no new game on it, or views already dropped."]].map(([k,t])=>el("div",{class:"panel"},el("span",{class:"tag "+k},V[k]),el("p",{},t))))),
  sec(head("Niche verdicts"),el("div",{class:"how"},[["open","10 top games or fewer, at least half made in the last 45 days, and no game over half of the players."],["owned","One game holds more than half of the players."],["crowded","8 or more top games and few new ones."]].map(([k,t])=>el("div",{class:"panel"},stag({state:k}),el("p",{},t))))),
  sec(head("Where the numbers come from"),el("div",{class:"panel"},el("p",{},"Views add up the top YouTube videos found for each meme, by the date each video was posted. Real totals are higher, and trend arrows can change between updates."),el("p",{style:"margin-top:10px"},"Game counts and players come from Roblox search and the Roblox charts. Small games can be missed. Game ideas are written by AI from these numbers."))))],
 meme:()=>{const m=D.memes.find(x=>slug(x.name)===H.item);if(!m)return views.missing();
  return[wrap(el("p",{style:"padding-top:24px"},more("memes","← All memes")),el("div",{class:"detail"},el("div",{},pic(m),el("div",{class:"spans"},Object.entries(SPAN).map(([k,t])=>el("div",{},el("span",{class:"dim"},t),el("b",{},num(seen(m,k))),el("span",{class:"dim"},"views"))))),
  el("div",{},tag(m),el("h1",{},m.name),el("p",{class:"big"},m.why),facts(m),m.idea&&m.verdict!=="skip"?el("p",{},el("b",{},"Game idea: "),m.idea):null,m.verdict!=="skip"?el("p",{class:"dim"},m.person?"This meme may use a real person. Make your own character and name.":"Make your own characters and name. Do not copy the original."):null,el("p",{},el("b",{},"The meme: "),m.what),el("p",{class:"dim"},m.searched?"Players search for it on Roblox.":"Players do not search for it on Roblox yet."),
   el("div",{class:"btns",style:"margin-top:18px"},goodMemes.includes(m)?el("a",{class:"btn",href:pickUrl(m.name,D.pick?.niche??room[0].name)},"Make a game on it"):null,ext(yt(m.name),{class:"btn"+(goodMemes.includes(m)?" alt":"")},"Search on YouTube"),/^https:\/\//.test(m.url)?ext(m.url,{class:"btn alt"},"Meme history"):null))),
  sec(head("Games made on it",m.count?`${games(m.count)}, ${num(m.players)} playing now.${m.games.length&&m.players>100?` The biggest has ${Math.min(100,Math.round(100*m.games[0].players/m.players))}% of the players.`:""}`:"No game found yet. You could be first."),el("div",{class:"games"},m.games.map(g=>ext(place(g),{class:"game"},icon(g),el("div",{},el("b",{},g.name),el("div",{class:"dim"},num(g.players)+" playing")))))))]},
 niche:()=>{const n=D.niches.find(x=>slug(x.name)===H.item);if(!n)return views.missing();
  const say={open:"New games are getting players here and no game owns it.",owned:`${n.all[0].name} has ${n.share}% of the players. Pick another niche.`,crowded:"Many strong games already, and few new ones get in."}[n.state];
  return[wrap(el("p",{style:"padding-top:24px"},more("niches","← All niches")),el("div",{class:"pagehead",style:"padding-top:14px"},stag(n),el("h1",{style:"margin-top:10px"},nname(n)),el("p",{},say),room.includes(n)?el("a",{class:"btn",style:"margin-top:16px",href:pickUrl(planOf(D.pick?.meme,n.name)?D.pick.meme:null,n.name)},"Make a game in this niche"):null),el("div",{class:"spans",style:"margin-top:22px"},[["Top games",n.games],["New (under 45 days)",n.fresh],["Playing now",num(n.players)],["Typical new game",n.fresh?num(n.newMedian)+" playing":"none"]].map(([k,v])=>el("div",{},el("span",{class:"dim"},k),el("b",{},v)))),
  sec(head("Who has the players"),el("div",{class:"panel "+n.state},share(n),el("ul",{class:"list",style:"list-style:none;padding:0;margin:14px 0 0"},n.all.map(g=>line(g,n.players))))))]},
 missing:()=>[wrap(page("Page not found","Memes and niches change with every update, so this one may be gone."),el("p",{style:"margin-top:20px"},el("a",{class:"btn",href:R+"index.html"},"Go to the home page")))]};
function found(q){const has=(t)=>t.toLowerCase().includes(q.toLowerCase()),m=D.memes.filter(x=>has(x.name+" "+x.what)).sort(byViews),n=D.niches.filter(x=>has(x.name)||x.all.some(g=>has(g.name))),g=[...new Map([...D.hot,...D.niches.flatMap(x=>x.all)].filter(x=>has(x.name)).map(x=>[x.place,x])).values()].sort((a,b)=>b.players-a.players).slice(0,8);
 return[wrap(page(`Results for "${q}"`,m.length+n.length+g.length?"":"Not on Trend Radar yet."),m.length?sec(head("Memes"),rows(m)):null,n.length?sec(head("Niches"),el("div",{class:"two"},n.slice(0,6).map(x=>niche(x,3)))):null,g.length?sec(head("Games"),el("div",{class:"grid"},g.map(gameCard))):null,el("p",{style:"margin-top:24px"},ext(yt(q),{class:"btn"},`Search "${q}" on YouTube`)))]}
function draw(){const q=$("#q").value.trim();$("#view").replaceChildren(...(q?found(q):(views[H.page]??views.missing)()).filter(Boolean))}
$("#when").textContent=new Date(D.at).toLocaleString("en-US",{month:"long",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit"});
$("#q").oninput=()=>{draw();scrollTo(0,0)};$("#q").value="";draw();
if(location.hash==="#mix")document.getElementById("mix")?.scrollIntoView();
