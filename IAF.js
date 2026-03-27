// =====================
// FULL SURVIVAL DATA (FIXED)
// =====================
const data = [
{
environment:"Desert",
tips:[
"Drink 4–5 liters water daily",
"Travel at night to avoid heat",
"Wear light clothes",
"Protect from sandstorms"
]
},
{
environment:"Jungle",
tips:[
"Stay on trails",
"Boil water before drinking",
"Use insect repellent",
"Avoid wild animals"
]
},
{
environment:"Mountain",
tips:[
"Carry warm clothes",
"Check weather",
"Use proper shoes",
"Stay hydrated"
]
},
{
environment:"Urban",
tips:[
"Keep emergency kit",
"Avoid damaged buildings",
"Stay updated",
"Store food & water"
]
},
{
environment:"General Survival & Awareness",
tips:[
{text:"Always carry a map and compass",tag:"Navigation"},
{text:"Learn to identify edible plants",tag:"Foraging"},
{text:"Stay hydrated, purify water before drinking",tag:"Water"},
{text:"Build shelters using natural resources",tag:"Shelter"},
{text:"Practice camouflage in different terrains",tag:"Concealment"},
{text:"Know basic knots for survival tasks",tag:"Knots"},
{text:"Memorize SOS signals (ground-to-air)",tag:"Signals"},
{text:"Keep a fire-starting kit ready",tag:"Fire"},
{text:"Learn to read animal tracks",tag:"Tracking"},
{text:"Stay alert to weather changes",tag:"Weather"}
]
},
{
environment:"Combat & Tactical Readiness",
tips:[
{text:"Maintain weapon cleanliness daily",tag:"WeaponCare"},
{text:"Practice silent movement at night",tag:"Stealth"},
{text:"Use cover effectively in firefights",tag:"Cover"},
{text:"Know hand signals for communication",tag:"Signals"},
{text:"Always carry extra ammunition",tag:"Ammo"},
{text:"Train for ambush survival",tag:"Ambush"},
{text:"Learn escape and evasion techniques",tag:"Evasion"},
{text:"Practice buddy system for safety",tag:"Buddy"},
{text:"Stay disciplined in ration usage",tag:"Rations"},
{text:"Keep morale high in tough times",tag:"Morale"}
]
},
{
environment:"Terrain-Specific Survival",
tips:[
{text:"Learn mountain climbing basics",tag:"Climbing"},
{text:"Prevent frostbite in high altitudes",tag:"Frostbite"},
{text:"Stay alert for landslides",tag:"Landslide"},
{text:"Know desert survival tricks",tag:"Desert"},
{text:"Avoid dehydration in hot climates",tag:"Heat"},
{text:"Protect against snake bites in jungles",tag:"Snake"},
{text:"Learn river crossing techniques",tag:"River"},
{text:"Stay safe from leeches in forests",tag:"Leeches"},
{text:"Recognize poisonous plants",tag:"Poison"},
{text:"Adapt to monsoon flooding",tag:"Flood"}
]
},
{
environment:"First Aid & Health",
tips:[
{text:"Carry a basic first aid kit",tag:"FirstAid"},
{text:"Learn CPR and bleeding control",tag:"CPR"},
{text:"Treat burns with clean cloth",tag:"Burns"},
{text:"Prevent infections with hygiene",tag:"Hygiene"},
{text:"Know signs of malaria/dengue",tag:"Disease"},
{text:"Handle fractures with splints",tag:"Fracture"},
{text:"Avoid contaminated food",tag:"FoodSafety"},
{text:"Manage stress under pressure",tag:"Stress"},
{text:"Stay fit with regular exercise",tag:"Fitness"},
{text:"Practice mental resilience",tag:"Resilience"}
]
},
{
environment:"Practical Skills",
tips:[
{text:"Repair gear with basic tools",tag:"Repair"},
{text:"Learn to improvise tools",tag:"Improvisation"},
{text:"Use radio for communication",tag:"Radio"},
{text:"Save energy by pacing movements",tag:"Energy"},
{text:"Train in night vision adaptation",tag:"NightVision"},
{text:"Keep documents waterproofed",tag:"Documents"},
{text:"Learn to barter with locals",tag:"Barter"},
{text:"Respect local culture for safety",tag:"Culture"},
{text:"Stay updated on situation awareness",tag:"Intel"},
{text:"Always plan exit routes",tag:"Escape"}
]
}
];

// =====================
// SURVIVAL SYSTEM
// =====================
const select=document.getElementById("env-select");
const list=document.getElementById("tips-list");
const search=document.getElementById("search");

// Fill dropdown
data.forEach(env=>{
let opt=document.createElement("option");
opt.value=env.environment;
opt.textContent=env.environment;
select.appendChild(opt);
});

// SHOW TIPS
function showTips(){
list.innerHTML="";
let env=select.value;
let query=search.value.toLowerCase();

data.forEach(e=>{
if(e.environment===env){

let box=document.createElement("div");
box.className="tip-box";

let title=document.createElement("h3");
title.textContent=e.environment;
box.appendChild(title);

e.tips.forEach(t=>{

// 🔥 HANDLE BOTH STRING + OBJECT
let text = typeof t === "string" ? t : t.text;
let tag = typeof t === "string" ? "General" : t.tag;

if(
text.toLowerCase().includes(query) ||
tag.toLowerCase().includes(query)
){
let p=document.createElement("p");
p.innerHTML = "• " + text + " <span style='color:#60a5fa;'>[" + tag + "]</span>";
box.appendChild(p);
}
});

list.appendChild(box);
}
});
}

// DEFAULT CATEGORY
select.value="General Survival & Awareness";
showTips();

select.onchange=showTips;
search.oninput=showTips;


// =====================
// CHAT SYSTEM (FIXED TIME)
// =====================
const chatBox=document.getElementById("chat-box");

function time(){
return new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'});
}

function loadChat(){
let msgs=JSON.parse(localStorage.getItem("chat")||"[]");
chatBox.innerHTML="";

msgs.forEach(m=>{
let div=document.createElement("div");
div.className="msg";
div.innerHTML=m.text+"<div class='time'>"+m.time+"</div>";
chatBox.appendChild(div);
});

chatBox.scrollTop=chatBox.scrollHeight;
}

document.getElementById("send-btn").onclick=()=>{
let input=document.getElementById("chat-input");
let msg=input.value.trim();
if(!msg)return;

let msgs=JSON.parse(localStorage.getItem("chat")||"[]");
msgs.push({text:msg,time:time()});

localStorage.setItem("chat",JSON.stringify(msgs));

input.value="";
loadChat();
};

loadChat();