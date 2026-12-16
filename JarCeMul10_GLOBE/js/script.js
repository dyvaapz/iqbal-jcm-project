// GLOBE — Login, welcome, interactive 2D world map and admin demo
const $ = (id) => document.getElementById(id);
const visitorTab=$("visitorTab"),adminTab=$("adminTab"),visitorForm=$("visitorForm"),adminForm=$("adminForm");
const loginPage=$("loginPage"),welcomePage=$("welcomePage"),explorerPage=$("explorerPage"),adminPage=$("adminPage");
const messageBox=$("messageBox"),adminPassword=$("adminPassword"),togglePassword=$("togglePassword");
let currentRole=null,currentName="Explorer",currentCountry="",mapInstance=null,countriesGeoJSON=null;

const historyData = {
  "Indonesia":{region:"SOUTHEAST ASIA",title:"The Proclamation of Independence",date:"17 August 1945",description:"Indonesia proclaimed its independence from Dutch colonial rule on 17 August 1945. The proclamation was read by Sukarno in Jakarta, marking a defining moment in the country's modern history.",facts:["Indonesia is the world's largest archipelago, made up of thousands of islands.","The red-and-white national flag is known as Sang Saka Merah Putih.","Borobudur, built around the 8th–9th centuries, is one of the world's great Buddhist monuments."],url:"https://www.britannica.com/place/Indonesia/History"},
  "Japan":{region:"EAST ASIA",title:"The Meiji Restoration",date:"1868",description:"The Meiji Restoration restored imperial rule and began a period of rapid political, social, and industrial transformation. Japan moved toward becoming a modern state.",facts:["Japan consists of thousands of islands, with four main islands.","The Edo period lasted from 1603 to 1868.","Mount Fuji is the country's highest mountain and a cultural symbol."],url:"https://www.britannica.com/event/Meiji-Restoration"},
  "China":{region:"EAST ASIA",title:"The Founding of the People's Republic of China",date:"1 October 1949",description:"Mao Zedong proclaimed the establishment of the People's Republic of China in Beijing, creating a new chapter in the country's modern political history.",facts:["China has one of the world's oldest continuous civilizations.","The Great Wall is a network of fortifications built across many centuries.","Paper, printing, gunpowder, and the compass are often called the Four Great Inventions of ancient China."],url:"https://www.britannica.com/place/China"},
  "Egypt":{region:"NORTH AFRICA",title:"The Unification of Ancient Egypt",date:"c. 3100 BCE",description:"Tradition associates the unification of Upper and Lower Egypt with the early ruler Narmer, marking the beginning of Egypt's dynastic era.",facts:["Ancient Egyptian civilization developed along the Nile River.","The Great Pyramid of Giza was built during the Old Kingdom.","Hieroglyphs combined signs representing sounds and objects."],url:"https://www.britannica.com/place/ancient-Egypt"},
  "United Kingdom":{region:"EUROPE",title:"The Signing of Magna Carta",date:"15 June 1215",description:"King John sealed Magna Carta at Runnymede. The charter became an influential symbol in the development of constitutional government and the principle that rulers are subject to law.",facts:["The United Kingdom is made up of England, Scotland, Wales, and Northern Ireland.","The Industrial Revolution began in Britain in the 18th century.","Stonehenge was built in several phases over thousands of years."],url:"https://www.bl.uk/magna-carta"},
  "France":{region:"EUROPE",title:"The Storming of the Bastille",date:"14 July 1789",description:"The storming of the Bastille in Paris became a major symbol of the French Revolution, a period that transformed France's political and social order.",facts:["The French Revolution began in 1789.","The Louvre began as a fortress in the late 12th century.","The Eiffel Tower was completed in 1889 for the Exposition Universelle."],url:"https://www.britannica.com/event/French-Revolution"},
  "United States":{region:"NORTH AMERICA",title:"The Declaration of Independence",date:"4 July 1776",description:"The Second Continental Congress adopted the Declaration of Independence, announcing that the thirteen American colonies regarded themselves as independent states.",facts:["The United States declared independence in 1776.","The country originally consisted of thirteen colonies.","The U.S. Constitution was signed in 1787."],url:"https://www.archives.gov/founding-docs/declaration"},
  "India":{region:"SOUTH ASIA",title:"India's Independence",date:"15 August 1947",description:"India became independent from British rule on 15 August 1947. The transfer of power marked a major turning point in the history of South Asia.",facts:["The Indus Valley Civilization is among the world's earliest urban civilizations.","The Taj Mahal was commissioned by Shah Jahan in the 17th century.","India's Constitution came into effect on 26 January 1950."],url:"https://www.britannica.com/place/India/Independent-India"}
};

function showMessage(message,type=""){messageBox.textContent=message;messageBox.className=type?`message-box ${type}`:"message-box";}
function switchTab(role){const v=role==="visitor";visitorTab.classList.toggle("active",v);adminTab.classList.toggle("active",!v);visitorTab.setAttribute("aria-selected",String(v));adminTab.setAttribute("aria-selected",String(!v));visitorForm.classList.toggle("hidden",!v);adminForm.classList.toggle("hidden",v);showMessage("");}
visitorTab.addEventListener("click",()=>switchTab("visitor"));adminTab.addEventListener("click",()=>switchTab("admin"));
function setLoading(button,text){button.disabled=true;button.querySelector("span:first-child").textContent=text;}
function resetLoading(button,text){button.disabled=false;button.querySelector("span:first-child").textContent=text;}
function showOnly(page){[loginPage,welcomePage,explorerPage,adminPage].forEach(p=>p.classList.add("hidden"));page.classList.remove("hidden");window.scrollTo({top:0,behavior:"smooth"});}
function openWelcome(name,country,role){currentName=name;currentCountry=country;currentRole=role;showOnly(welcomePage);$("welcomeTitle").textContent=role==="admin"?"Welcome Back, Iqbal!":`Welcome, ${name}!`;$("welcomeDescription").textContent=role==="admin"?"Your administrator space is ready. Preview the historical stories of our world.":`Greetings from ${country}. Are you ready to explore the fascinating history of our world?`;$("welcomeRole").textContent=role==="admin"?"ADMINISTRATOR SESSION":"YOUR PERSONAL HISTORY JOURNEY";$("startButton").querySelector("span:first-child").textContent=role==="admin"?"Open Admin Dashboard":"Start Exploring";}
visitorForm.addEventListener("submit",e=>{e.preventDefault();const name=$("visitorName").value.trim(),country=$("visitorCountry").value;if(name.length<2){showMessage("Please enter a name with at least 2 characters.","error");return;}if(!country){showMessage("Please select your country of origin.","error");return;}showMessage("");setLoading($("visitorButton"),"Preparing your journey...");setTimeout(()=>{resetLoading($("visitorButton"),"Enter GLOBE");openWelcome(name,country,"visitor");},700);});
adminForm.addEventListener("submit",e=>{e.preventDefault();if($("adminName").value.trim()==="iqbal"&&adminPassword.value==="212121"){showMessage("");setLoading($("adminButton"),"Verifying access...");setTimeout(()=>{resetLoading($("adminButton"),"Access Dashboard");openWelcome("Iqbal","Administrator","admin");},700);}else showMessage("Incorrect username or password. Please try again.","error");});
togglePassword.addEventListener("click",()=>{const show=adminPassword.type==="password";adminPassword.type=show?"text":"password";togglePassword.textContent=show?"◎":"◉";togglePassword.setAttribute("aria-label",show?"Hide password":"Show password");togglePassword.setAttribute("aria-pressed",String(show));});

$("startButton").addEventListener("click",()=>{if(currentRole==="admin"){showOnly(adminPage);}else{showOnly(explorerPage);$("explorerGreeting").textContent=`Hello, ${currentName}`;initializeMap();}});
$("adminExploreButton").addEventListener("click",()=>{showOnly(explorerPage);$("explorerGreeting").textContent="Admin preview";initializeMap();});
function logout(){currentRole=null;visitorForm.reset();adminForm.reset();adminPassword.type="password";togglePassword.textContent="◉";togglePassword.setAttribute("aria-pressed","false");showMessage("");switchTab("visitor");showOnly(loginPage);}
$("welcomeLogout").addEventListener("click",logout);$("explorerLogout").addEventListener("click",logout);$("adminLogout").addEventListener("click",logout);
$("explorerHome").addEventListener("click",e=>{e.preventDefault();showOnly(welcomePage);});

function showHistoryLoading(name){
  $("historyEmpty").classList.add("hidden");
  $("historyContent").classList.remove("hidden");
  $("historyRegion").textContent="WORLD HISTORY";
  $("historyCountry").textContent=name;
  $("historyTitle").textContent="Finding this country's story…";
  $("historyDate").textContent="Loading historical references";
  $("historyDescription").textContent="GLOBE is retrieving a short history overview and country facts. Please wait a moment.";
  $("historyFacts").replaceChildren();
  $("historySource").href="https://en.wikipedia.org/wiki/"+encodeURIComponent(name);
}
function renderHistoryProfile(name,data){
  $("historyEmpty").classList.add("hidden");$("historyContent").classList.remove("hidden");
  $("historyRegion").textContent=data.region||"WORLD HISTORY";
  $("historyCountry").textContent=name;
  $("historyTitle").textContent=data.title||"A brief history";
  $("historyDate").textContent=data.date||"See historical source";
  $("historyDescription").textContent=data.description||"A short historical overview is available through the reference below.";
  const list=$("historyFacts");list.replaceChildren();
  (data.facts||[]).slice(0,3).forEach(fact=>{const li=document.createElement("li");li.textContent=fact;list.appendChild(li);});
  $("historySource").href=data.url||("https://en.wikipedia.org/wiki/"+encodeURIComponent(name));
}
function renderCountry(name){
  const data=historyData[name];
  if(data){renderHistoryProfile(name,data);return;}
  showHistoryLoading(name);
  fetchCountryProfile(name).then(profile=>renderHistoryProfile(name,profile)).catch(error=>{
    console.error("GLOBE country profile error:",error);
    $("historyTitle").textContent="Historical profile unavailable";
    $("historyDate").textContent="Reference could not be loaded";
    $("historyDescription").textContent="This country is selectable, but its online history reference could not be retrieved. Please check your internet connection and try again.";
    $("historyFacts").replaceChildren();
    ["Open the country history reference below for its historical timeline.","Check the country's major independence or state-formation milestones.","Explore its culture, geography, and heritage through a trusted source."].forEach(f=>{const li=document.createElement("li");li.textContent=f;$("historyFacts").appendChild(li);});
  });
}

// For countries without a hand-curated profile, fetch a country overview and
// its history article from Wikipedia's public API. No database is required.
async function fetchCountryProfile(country){
  const wikiApi="https://en.wikipedia.org/w/api.php?action=query&format=json&prop=extracts&explaintext=1&exchars=5200&titles=";
  const requestWiki=async title=>{
    const response=await fetch(wikiApi+encodeURIComponent(title)+"&origin=*");
    if(!response.ok)throw new Error("Wikipedia request failed");
    const json=await response.json();
    const page=Object.values(json.query.pages)[0];
    return {title:page.title,extract:(page.extract||"").replace(/\s+/g," ").trim()};
  };
  const [historyPage,countryPage]=await Promise.all([
    requestWiki("History of "+country).catch(()=>requestWiki(country)),
    requestWiki(country)
  ]);
  const historyText=historyPage.extract||countryPage.extract;
  const yearMatch=historyText.match(/\b(?:c\.\s*)?\d{1,4}\s?(?:BCE|BC|CE|AD)\b|\b(?:1[0-9]{3}|20[0-2][0-9])\b/i);
  const sentences=historyText.match(/[^.!?]+[.!?]+/g)||[];
  const overview=sentences.slice(0,3).join(" ").trim()||historyText.slice(0,650);
  const factSentences=(countryPage.extract.match(/[^.!?]+[.!?]+/g)||[])
    .map(s=>s.trim()).filter(s=>s.length>35).slice(0,3);
  while(factSentences.length<3){
    factSentences.push(`${country} has a distinct historical and cultural heritage. Explore the source below for more details.`);
  }
  return {
    region:"COUNTRY HISTORY",
    title:`A brief history of ${country}`,
    date:yearMatch?`Historical year mentioned in the source: ${yearMatch[0]}`:"See the historical timeline in the source",
    description:overview||`Explore the historical development of ${country} through the linked reference.`,
    facts:factSentences,
    url:"https://en.wikipedia.org/wiki/"+encodeURIComponent(historyPage.title||("History_of_"+country))
  };
}

async function loadCountries(){
  if(countriesGeoJSON)return countriesGeoJSON;
  const response=await fetch("https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson");
  if(!response.ok)throw new Error("Could not load country boundaries.");
  countriesGeoJSON=await response.json();return countriesGeoJSON;
}
function getCountryName(feature){const p=feature.properties||{};return p.ADMIN||p.name||p.name_en||p.NAME||"Unknown country";}
async function initializeMap(){
  if(mapInstance)return;
  $("mapHint").textContent="Preparing the interactive atlas…";
  try{
    const geo=await loadCountries();
    mapInstance=L.map("worldMap",{worldCopyJump:true,minZoom:1,maxZoom:7}).setView([20,5],2);
    // OpenStreetMap standard tiles do not require a CARTO API key.
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{
      attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      subdomains:"abc",maxZoom:19
    }).addTo(mapInstance);
    L.geoJSON(geo,{
      style:()=>({color:"#6F927B",weight:.7,fillColor:"#A9C2A7",fillOpacity:.13}),
      onEachFeature:(feature,layer)=>{
        const name=getCountryName(feature);
        // Permanent country labels, including on smaller countries where possible.
        layer.bindTooltip(name,{permanent:true,direction:"center",className:"country-name-tooltip",opacity:.96,sticky:false});
        layer.on({
          mouseover:e=>e.target.setStyle({fillOpacity:.42,weight:1.5,color:"#416B55"}),
          mouseout:e=>e.target.setStyle({fillOpacity:.13,weight:.7,color:"#6F927B"}),
          click:()=>renderCountry(name)
        });
      }
    }).addTo(mapInstance);
    $("mapHint").textContent="Country names are shown on the map · Select any country";
  }catch(error){
    $("mapHint").textContent="Map data could not load. Please check your internet connection.";
    console.error("GLOBE map error:",error);
  }
}


