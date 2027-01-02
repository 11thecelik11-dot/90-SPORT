// 90+SPORT — transfer demo + gerçek Süper Lig takım/kadro verisi
const transfers = [
 {id:1,name:"Arda Yılmaz",age:22,position:"Sağ Kanat",from:"Fenerbahçe",to:"Borussia Dortmund",league:"Süper Lig",fee:"€18M",stage:"Görüşmeler",prob:62,club:"Fenerbahçe",country:"Türkiye",detail:"Örnek demo kaydı. Gerçek haber değildir."},
 {id:2,name:"Mert Kaya",age:25,position:"Merkez Orta Saha",from:"Galatasaray",to:"Aston Villa",league:"Süper Lig",fee:"€24M",stage:"İddia",prob:35,club:"Galatasaray",country:"Türkiye",detail:"Örnek demo kaydı. Gerçek haber değildir."},
 {id:3,name:"Lucas Silva",age:23,position:"Forvet",from:"Benfica",to:"Liverpool",league:"Premier League",fee:"€32M",stage:"Takipte",prob:48,club:"Benfica",country:"Brezilya",detail:"Örnek demo kaydı."},
 {id:4,name:"Daniel Costa",age:27,position:"Sol Bek",from:"Real Sociedad",to:"AC Milan",league:"La Liga",fee:"€15M",stage:"Resmîleşmeye yakın",prob:78,club:"Real Sociedad",country:"İspanya",detail:"Örnek demo kaydı."},
 {id:5,name:"Jonas Weber",age:21,position:"On Numara",from:"Bayern Münih",to:"Paris Saint-Germain",league:"Bundesliga",fee:"€40M",stage:"İddia",prob:29,club:"Bayern Münih",country:"Almanya",detail:"Örnek demo kaydı."},
 {id:6,name:"Amine Diallo",age:24,position:"Sol Kanat",from:"Lyon",to:"Juventus",league:"Ligue 1",fee:"€21M",stage:"Görüşmeler",prob:55,club:"Lyon",country:"Fransa",detail:"Örnek demo kaydı."},
 {id:7,name:"Marco Rossi",age:26,position:"Stoper",from:"Inter",to:"Barcelona",league:"Serie A",fee:"€28M",stage:"Takipte",prob:41,club:"Inter",country:"İtalya",detail:"Örnek demo kaydı."},
 {id:8,name:"Emir Demir",age:20,position:"Kaleci",from:"Trabzonspor",to:"Sevilla",league:"Süper Lig",fee:"€7M",stage:"İddia",prob:22,club:"Trabzonspor",country:"Türkiye",detail:"Örnek demo kaydı."}
];

const API = "https://www.thesportsdb.com/api/v1/json/123";
const CACHE_MS = 6 * 60 * 60 * 1000;
let selectedLeague="Tümü", showFavorites=false, currentView="transfers";
let favorites=JSON.parse(localStorage.getItem("90sport-favorites")||"[]");
const $=s=>document.querySelector(s);
const grid=$("#transferGrid");

function esc(v=""){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function cachedGet(key){
 try{const item=JSON.parse(localStorage.getItem("90sport-api-"+key)||"null");if(item&&Date.now()-item.time<CACHE_MS)return item.data}catch(e){}
 return null;
}
function cacheSet(key,data){try{localStorage.setItem("90sport-api-"+key,JSON.stringify({time:Date.now(),data}))}catch(e){}}
async function apiGet(path,cacheKey){
 const cached=cachedGet(cacheKey);if(cached)return cached;
 const response=await fetch(`${API}/${path}`);
 if(!response.ok)throw new Error(`API yanıtı: ${response.status}`);
 const data=await response.json();cacheSet(cacheKey,data);return data;
}
function saveFavorites(){localStorage.setItem("90sport-favorites",JSON.stringify(favorites));updateFavCount()}
function updateFavCount(){$("#favCount").textContent=favorites.length}
function render(){
 const q=$("#searchInput").value.trim().toLocaleLowerCase("tr");
 const filtered=transfers.filter(t=>(selectedLeague==="Tümü"||t.league===selectedLeague)&&(!showFavorites||favorites.includes(t.id))&&(`${t.name} ${t.from} ${t.to} ${t.position}`.toLocaleLowerCase("tr").includes(q)));
 grid.innerHTML=filtered.length?filtered.map(t=>`<article class="transfer-card" data-id="${t.id}" tabindex="0" aria-label="${esc(t.name)} profilini aç">
  <div class="card-top"><span class="league-label">${esc(t.league)}</span><button class="fav-heart ${favorites.includes(t.id)?"saved":""}" data-fav="${t.id}" aria-label="Favoriye ekle">${favorites.includes(t.id)?"♥":"♡"}</button></div>
  <div class="player-row"><div class="avatar">⚽</div><div><h3>${esc(t.name)}</h3><p>${esc(t.position)} · ${t.age} yaş</p></div></div>
  <div class="transfer-arrow"><span class="club">${esc(t.from)}</span><span class="arrow">→</span><span class="club">${esc(t.to)}</span></div>
  <div class="card-bottom"><span class="stage">${esc(t.stage)}</span><span class="fee">${esc(t.fee)}</span></div>
 </article>`).join(""):`<div class="empty">${showFavorites?"Henüz favori oyuncun yok.":"Aramana uygun transfer bulunamadı."}</div>`;
}
function openProfile(id){
 const t=transfers.find(x=>x.id===id);if(!t)return;
 $("#modalContent").innerHTML=`<div class="profile-head"><div class="profile-avatar">⚽</div><div><p class="eyebrow">OYUNCU PROFİLİ · DEMO</p><h2 id="modalName">${esc(t.name)}</h2><p>${esc(t.position)} · ${t.age} yaş · ${esc(t.country)}</p></div></div>
 <div class="profile-grid">
  <div class="info-box"><small>Mevcut kulüp</small><b>${esc(t.from)}</b></div>
  <div class="info-box"><small>İlgilenen kulüp (demo)</small><b>${esc(t.to)}</b></div>
  <div class="info-box"><small>Transfer aşaması</small><b>${esc(t.stage)}</b></div>
  <div class="info-box"><small>Tahmini bonservis (demo)</small><b>${esc(t.fee)}</b></div>
  <div class="info-box"><small>Transfer olasılığı (demo)</small><b>%${t.prob}</b></div>
  <div class="info-box"><small>Lig</small><b>${esc(t.league)}</b></div>
 </div><p class="profile-note">${esc(t.detail)}<br><br>Bu transfer bilgileri örnektir; doğrulanmış haber değildir.</p>
 <button class="save-profile" id="modalFav">${favorites.includes(t.id)?"♥ Favorilerden çıkar":"♡ Favorilere ekle"}</button>`;
 $("#profileModal").classList.remove("hidden");
 $("#modalFav").onclick=()=>toggleFavorite(t.id,true);
}
function openRealPlayer(player){
 const photo=player.strCutout||player.strThumb||"";
 const name=player.strPlayer||"İsimsiz futbolcu";
 $("#modalContent").innerHTML=`<div class="profile-head">${photo?`<img class="real-player-photo" src="${esc(photo)}" alt="${esc(name)}" onerror="this.style.display='none'">`:`<div class="profile-avatar">⚽</div>`}<div><p class="eyebrow">FUTBOLCU PROFİLİ · API</p><h2 id="modalName">${esc(name)}</h2><p>${esc(player.strPosition||"Pozisyon bilgisi yok")}</p></div></div>
 <div class="profile-grid">
  <div class="info-box"><small>Takım</small><b>${esc(player.strTeam||"—")}</b></div>
  <div class="info-box"><small>Uyruk</small><b>${esc(player.strNationality||"—")}</b></div>
  <div class="info-box"><small>Doğum tarihi</small><b>${esc(player.dateBorn||"—")}</b></div>
  <div class="info-box"><small>Forma numarası</small><b>${esc(player.strNumber||"—")}</b></div>
 </div><p class="profile-note">Bu profil, TheSportsDB API kaydındaki bilgilerden oluşturulmuştur. Kaynakta eksik veya eski bilgi bulunabilir.</p>`;
 $("#profileModal").classList.remove("hidden");
}
function toggleFavorite(id,fromModal=false){favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];saveFavorites();render();if(fromModal)openProfile(id)}
grid.addEventListener("click",e=>{const fav=e.target.closest("[data-fav]");if(fav){e.stopPropagation();toggleFavorite(Number(fav.dataset.fav));return}const card=e.target.closest("[data-id]");if(card)openProfile(Number(card.dataset.id))});
grid.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-id]"))openProfile(Number(e.target.dataset.id))});
$("#searchInput").addEventListener("input",()=>{if(currentView==="transfers")render();else filterRealCards()});
$("#leagueFilters").addEventListener("click",e=>{const b=e.target.closest("[data-league]");if(!b)return;selectedLeague=b.dataset.league;document.querySelectorAll(".league-chip").forEach(x=>x.classList.toggle("active",x===b));render()});

function favoritesView(){showFavorites=true;currentView="transfers";showSection("transfers");$("#favBtn").classList.add("active");$("#allBtn").classList.remove("active");$("#favoritesNav").classList.add("active");render();$("#transferGrid").scrollIntoView({behavior:"smooth",block:"start"})}
function allView(){showFavorites=false;$("#allBtn").classList.add("active");$("#favBtn").classList.remove("active");$("#favoritesNav").classList.remove("active");render()}
function showSection(which){
 currentView=which;
 $("#transfersSection").classList.toggle("hidden-section",which!=="transfers");
 $("#teamsSection").classList.toggle("hidden-section",which!=="teams");
 $("#transfersTab").classList.toggle("active",which==="transfers");
 $("#teamsTab").classList.toggle("active",which==="teams");
}
$("#transfersTab").onclick=()=>{showSection("transfers");allView()};
$("#teamsTab").onclick=()=>{showSection("teams");loadTeams()};
$("#favBtn").onclick=favoritesView;$("#favoritesNav").onclick=favoritesView;$("#bottomFavNav").onclick=favoritesView;
$("#allBtn").onclick=allView;
$("#homeNav").onclick=()=>{showSection("transfers");allView();window.scrollTo({top:0,behavior:"smooth"})};
$("#topNav").onclick=()=>window.scrollTo({top:0,behavior:"smooth"});
$("#closeModal").onclick=()=>$("#profileModal").classList.add("hidden");
$("#profileModal").addEventListener("click",e=>{if(e.target.dataset.close)$("#profileModal").classList.add("hidden")});
document.addEventListener("keydown",e=>{if(e.key==="Escape")$("#profileModal").classList.add("hidden")});
$("#themeBtn").onclick=()=>{document.body.classList.toggle("light");$("#themeBtn").textContent=document.body.classList.contains("light")?"☀":"☾"};

let teamsLoaded=false, allTeams=[], selectedTeam=null;
async function loadTeams(){
 if(teamsLoaded)return;
 const status=$("#teamStatus");status.textContent="Süper Lig takımları kaynaktan alınıyor…";
 try{
  // Önce Türkiye futbol liglerini bul; ardından adı Süper Lig olan ligi seç.
  const leagueData=await apiGet("search_all_leagues.php?c=Turkey&s=Soccer","turkey-leagues");
  const leagues=leagueData.leagues||[];
  const league=leagues.find(x=>/s[uü]per lig|super league/i.test(x.strLeague||""));
  if(!league)throw new Error("Ücretsiz kaynakta Türkiye Süper Lig kaydı bulunamadı. Kaynak lig adını sunmuyor olabilir.");
  const teamData=await apiGet(`search_all_teams.php?l=${encodeURIComponent(league.strLeague)}`,`teams-${league.idLeague||league.strLeague}`);
  allTeams=teamData.teams||[];
  if(!allTeams.length)throw new Error("Kaynak bu lig için takım listesi döndürmedi.");
  teamsLoaded=true;status.textContent=`${league.strLeague} · ${allTeams.length} takım kaydı bulundu.`;
  renderTeams(allTeams);
 }catch(err){status.textContent=`Takım verisi alınamadı: ${err.message} Sayfayı yenileyip tekrar deneyebilirsin.`}
}
function renderTeams(list){
 $("#teamGrid").innerHTML=list.map(team=>`<article class="transfer-card team-card" data-team="${esc(team.idTeam)}">
  <div class="team-logo-wrap">${team.strTeamBadge?`<img class="team-logo" src="${esc(team.strTeamBadge)}" alt="" loading="lazy" onerror="this.style.display='none'">`:`<span class="team-placeholder">⚽</span>`}</div>
  <h3>${esc(team.strTeam||"Takım")}</h3><p class="team-meta">${esc(team.strStadium||"Stadyum bilgisi yok")}</p>
  <button class="save-profile team-open" data-team="${esc(team.idTeam)}">Kadroyu görüntüle</button>
 </article>`).join("");
 filterRealCards();
}
function filterRealCards(){
 const q=$("#searchInput").value.trim().toLocaleLowerCase("tr");
 if(currentView==="teams"&&!selectedTeam){
  const filtered=allTeams.filter(t=>(t.strTeam||"").toLocaleLowerCase("tr").includes(q));
  renderTeamsWithoutFilter(filtered);
 }
}
function renderTeamsWithoutFilter(list){
 $("#teamGrid").innerHTML=list.map(team=>`<article class="transfer-card team-card">
  <div class="team-logo-wrap">${team.strTeamBadge?`<img class="team-logo" src="${esc(team.strTeamBadge)}" alt="" loading="lazy" onerror="this.style.display='none'">`:`<span class="team-placeholder">⚽</span>`}</div>
  <h3>${esc(team.strTeam||"Takım")}</h3><p class="team-meta">${esc(team.strStadium||"Stadyum bilgisi yok")}</p>
  <button class="save-profile team-open" data-team="${esc(team.idTeam)}">Kadroyu görüntüle</button>
 </article>`).join("")||`<div class="empty">Aramana uygun takım bulunamadı.</div>`;
}
$("#teamGrid").addEventListener("click",e=>{const b=e.target.closest("[data-team]");if(!b)return;const id=b.dataset.team;const team=allTeams.find(t=>String(t.idTeam)===String(id));if(team)loadSquad(team)});
async function loadSquad(team){
 selectedTeam=team;$("#teamGrid").classList.add("hidden-section");$("#squadPanel").classList.remove("hidden-section");
 $("#squadTitle").textContent=team.strTeam||"Takım kadrosu";$("#playerGrid").innerHTML=`<div class="api-status">Oyuncu kadrosu yükleniyor…</div>`;
 try{
  const data=await apiGet(`lookup_all_players.php?id=${encodeURIComponent(team.idTeam)}`,`squad-${team.idTeam}`);
  const players=data.player||[];
  if(!players.length){$("#playerGrid").innerHTML=`<div class="empty">Bu takım için kaynakta kadro bilgisi bulunamadı.</div>`;return}
  $("#playerGrid").innerHTML=players.map((p,i)=>`<article class="transfer-card real-player-card" data-player-index="${i}">
   <div class="player-row">${p.strCutout||p.strThumb?`<img class="real-player-thumb" src="${esc(p.strCutout||p.strThumb)}" alt="" loading="lazy" onerror="this.style.display='none'">`:`<div class="avatar">⚽</div>`}
    <div><h3>${esc(p.strPlayer||"İsimsiz futbolcu")}</h3><p>${esc(p.strPosition||"Pozisyon belirtilmemiş")}</p></div></div>
  </article>`).join("");
  $("#playerGrid").querySelectorAll("[data-player-index]").forEach((el,i)=>el.addEventListener("click",()=>openRealPlayer(players[i])));
 }catch(err){$("#playerGrid").innerHTML=`<div class="empty">Kadro alınamadı: ${esc(err.message)}</div>`}
}
$("#backTeams").onclick=()=>{selectedTeam=null;$("#squadPanel").classList.add("hidden-section");$("#teamGrid").classList.remove("hidden-section");filterRealCards()};

updateFavCount();render();
console.log("90+SPORT güncel sürüm hazır");
