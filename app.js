(function(){
"use strict";
const API_BASE="https://api.themoviedb.org/3";
const IMG="https://image.tmdb.org/t/p/";
const DEMO=[
{id:27205,title:"Inception",original_title:"Inception",overview:"A skilled thief is offered a chance to have his past erased if he can accomplish the impossible: planting an idea in someone's mind.",release_date:"2010-07-15",vote_average:8.4,poster_path:"/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",backdrop_path:"/s3TBrRGB1iav7gFOCNx3H31MoES.jpg",genre_ids:[28,878,12],original_language:"en"},
{id:157336,title:"Interstellar",original_title:"Interstellar",overview:"When Earth faces an uncertain future, a team of explorers travels beyond this galaxy to discover whether mankind has a future among the stars.",release_date:"2014-11-05",vote_average:8.5,poster_path:"/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",backdrop_path:"/xJHokMbljvjADYdit5fK5VQsXEG.jpg",genre_ids:[12,18,878],original_language:"en"},
{id:155,title:"The Dark Knight",original_title:"The Dark Knight",overview:"Batman faces a criminal mastermind whose crimes bring Gotham to the edge of chaos.",release_date:"2008-07-16",vote_average:8.5,poster_path:"/qJ2tW6WMUDux911r6m7haRef0WH.jpg",backdrop_path:"/dqK9Hag1054tghRQSqLSfrkvQnA.jpg",genre_ids:[18,28,80,53],original_language:"en"},
{id:693134,title:"Dune: Part Two",original_title:"Dune: Part Two",overview:"Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.",release_date:"2024-02-27",vote_average:8.2,poster_path:"/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",backdrop_path:"/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg",genre_ids:[878,12],original_language:"en"},
{id:872585,title:"Oppenheimer",original_title:"Oppenheimer",overview:"The story of J. Robert Oppenheimer and the difficult choices surrounding the creation of the atomic age.",release_date:"2023-07-19",vote_average:8.1,poster_path:"/ptpr0kGAckfQkJeJIt8st5dglvd.jpg",backdrop_path:"/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg",genre_ids:[18,36],original_language:"en"},
{id:361743,title:"Top Gun: Maverick",original_title:"Top Gun: Maverick",overview:"After decades of service, Maverick trains a new generation of pilots for a demanding mission.",release_date:"2022-05-24",vote_average:8.2,poster_path:"/62HCnUTziyWcpDaBO2i1DX17ljH.jpg",backdrop_path:"/odJ4hx6g6vBt4lBWKFD1tI8WS4x.jpg",genre_ids:[28,18],original_language:"en"},
{id:346698,title:"Barbie",original_title:"Barbie",overview:"Barbie and Ken discover a new world beyond the perfect life they knew in Barbieland.",release_date:"2023-07-19",vote_average:7.0,poster_path:"/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg",backdrop_path:"/nHf61UzkfFno5X1ofIhugCPus2R.jpg",genre_ids:[35,12,14],original_language:"en"},
{id:569094,title:"Spider-Man: Across the Spider-Verse",original_title:"Spider-Man: Across the Spider-Verse",overview:"Miles Morales swings into a multiverse adventure that brings together a team of Spider-people.",release_date:"2023-05-31",vote_average:8.4,poster_path:"/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",backdrop_path:"/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",genre_ids:[16,28,12,878],original_language:"en"},
{id:278,title:"The Shawshank Redemption",original_title:"The Shawshank Redemption",overview:"Two imprisoned men form a lasting friendship and find hope in an unlikely place.",release_date:"1994-09-23",vote_average:8.7,poster_path:"/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg",backdrop_path:"/kXfqcdQKsToO0OUXHcrrNCHDBzO.jpg",genre_ids:[18,80],original_language:"en"},
{id:76600,title:"Avatar: The Way of Water",original_title:"Avatar: The Way of Water",overview:"Jake Sully and Neytiri work to protect their family as a new threat arrives on Pandora.",release_date:"2022-12-14",vote_average:7.6,poster_path:"/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",backdrop_path:"/7ABsaBkO1jA2psC8Hy4IDHK9nSW.jpg",genre_ids:[878,12,28],original_language:"en"},
{id:299536,title:"Avengers: Infinity War",original_title:"Avengers: Infinity War",overview:"The Avengers and their allies face a powerful enemy determined to reshape the universe.",release_date:"2018-04-25",vote_average:8.2,poster_path:"/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg",backdrop_path:"/mDfJG3LC3Dqb67AZ52x3Z0jU0uB.jpg",genre_ids:[12,28,878],original_language:"en"},
{id:24428,title:"The Avengers",original_title:"The Avengers",overview:"Earth's mightiest heroes join forces when a new danger threatens the planet.",release_date:"2012-04-25",vote_average:7.7,poster_path:"/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",backdrop_path:"/9BBTo63ANSmhC4e6r62OJFuK2GL.jpg",genre_ids:[878,28,12],original_language:"en"}
];
const GENRES=[{id:28,name:"Action"},{id:12,name:"Adventure"},{id:16,name:"Animation"},{id:35,name:"Comedy"},{id:80,name:"Crime"},{id:18,name:"Drama"},{id:14,name:"Fantasy"},{id:27,name:"Horror"},{id:9648,name:"Mystery"},{id:10749,name:"Romance"},{id:878,name:"Science Fiction"},{id:53,name:"Thriller"}];
const LANGS={en:"ENGLISH",ml:"MALAYALAM",ta:"TAMIL",hi:"HINDI",te:"TELUGU",kn:"KANNADA",ja:"JAPANESE",ko:"KOREAN",es:"SPANISH",fr:"FRENCH",zh:"CHINESE"};
const state={view:"home",movies:DEMO.slice(),page:1,totalPages:1,token:localStorage.getItem("jmb_tmdb_token")||"",genres:GENRES,search:"",genre:"",language:"",sort:"popularity.desc",details:null,videoKey:null,loading:false,source:"demo"};
const $=id=>document.getElementById(id);
const escapeHtml=value=>String(value==null?"":value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
const yearOf=movie=>movie.release_date?String(movie.release_date).slice(0,4):"TBA";
const posterUrl=path=>path?IMG+"w500"+path:"";
const backdropUrl=path=>path?IMG+"w1280"+path:"";
const getSaved=()=>{try{return JSON.parse(localStorage.getItem("jmb_watchlist")||"[]")}catch(e){return []}};
const savedSet=()=>new Set(getSaved().map(String));
function toast(message){const node=$("toast");node.textContent=message;node.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>node.classList.remove("show"),2500)}
function updateCount(){$("watchCount").textContent=getSaved().length}
function genreNames(movie){const ids=movie.genre_ids||[];return ids.map(id=>{const found=state.genres.find(g=>Number(g.id)===Number(id));return found?found.name:""}).filter(Boolean).slice(0,2).join(" · ")||"FEATURED FILM"}
function createCard(movie){
 const saved=savedSet().has(String(movie.id));const poster=posterUrl(movie.poster_path);const title=escapeHtml(movie.title||movie.name||"Untitled");const rating=Number(movie.vote_average||0).toFixed(1);
 return '<article class="movie-card" tabindex="0" role="button" aria-label="View '+title+'" data-open="'+escapeHtml(movie.id)+'"><div class="poster-wrap">'+(poster?'<img loading="lazy" src="'+escapeHtml(poster)+'" alt="'+title+' poster" onload="this.nextElementSibling.style.display=\'none\'" onerror="this.style.display=\'none\'">':'')+'<div class="poster-fallback"><strong>'+title+'</strong><small>'+escapeHtml(yearOf(movie))+' · JMB CINEMAS</small></div><div class="poster-top"><span class="rating-pill">★ '+rating+'</span><button class="save-button '+(saved?"saved":"")+'" data-save="'+escapeHtml(movie.id)+'" aria-label="'+(saved?"Remove from":"Add to")+' watchlist">'+(saved?"♥":"♡")+'</button></div><div class="poster-overlay"><span>VIEW DETAILS</span><b>↗</b></div></div><div class="movie-info"><h3 class="movie-title">'+title+'</h3><div class="movie-meta"><span>'+escapeHtml(yearOf(movie))+'</span><span class="dot"></span><span class="movie-language">'+escapeHtml((LANGS[movie.original_language]||movie.original_language||"FILM").replace("ENGLISH","EN"))+'</span></div></div></article>';
}
function render(){
 let list=state.movies.slice();
 if(state.view==="watchlist"){const ids=savedSet();list=list.filter(m=>ids.has(String(m.id)))}
 if(state.search&&!state.token)list=list.filter(m=>(m.title||"").toLowerCase().includes(state.search.toLowerCase()));
 if(state.genre)list=list.filter(m=>(m.genre_ids||[]).map(Number).includes(Number(state.genre)));
 if(state.language)list=list.filter(m=>m.original_language===state.language);
 if(state.view==="watchlist"){$("sectionTitle").innerHTML='Your <em>watchlist.</em>';$("sectionOverline").textContent="YOUR SAVED MOVIE COLLECTION";$("sectionSubtitle").textContent="All the films you have saved, together."}
 else if(state.view==="trending"){$("sectionTitle").innerHTML='What’s <em>trending.</em>';$("sectionOverline").textContent="THE MOVIES EVERYONE IS TALKING ABOUT";$("sectionSubtitle").textContent="Popular with movie fans this week."}
 else if(state.view==="upcoming"){$("sectionTitle").innerHTML='Coming <em>soon.</em>';$("sectionOverline").textContent="YOUR NEXT BIG SCREEN DISCOVERIES";$("sectionSubtitle").textContent="Keep an eye on the films arriving soon."}
 else if(state.view==="popular"){$("sectionTitle").innerHTML='Crowd <em>favourites.</em>';$("sectionOverline").textContent="POPULAR MOVIES";$("sectionSubtitle").textContent="Discover the films people are watching."}
 else if(state.view==="now_playing"){$("sectionTitle").innerHTML='Now in <em>cinemas.</em>';$("sectionOverline").textContent="CURRENT THEATRICAL RELEASES";$("sectionSubtitle").textContent="Find movies currently showing."}
 else{$("sectionTitle").innerHTML=state.search?'Search <em>results.</em>':'Explore the <em>collection.</em>';$("sectionOverline").textContent=state.search?"MOVIE SEARCH":"HANDPICKED FOR YOUR NEXT MOVIE NIGHT";$("sectionSubtitle").textContent=state.search?"Results matching your search.":"A growing universe of films, all in one place."}
 $("movieGrid").innerHTML=list.map(createCard).join("");
 $("emptyState").classList.toggle("hidden",list.length!==0);
 $("resultCount").textContent=state.source==="tmdb"?(list.length+" MOVIES SHOWN"):"DEMO COLLECTION";
 $("loadMore").classList.toggle("hidden",!(state.token&&state.page<state.totalPages&&state.view!=="watchlist"&&!state.search));
 $("databaseBanner").classList.toggle("hidden",!!state.token);
 updateCount();updateNav();
}
function updateNav(){
 document.querySelectorAll("[data-view]").forEach(button=>{button.classList.toggle("active",button.dataset.view===state.view);if(button.classList.contains("quick-chip"))button.classList.toggle("selected",button.dataset.view===state.view)});
}
function populateGenres(){
 $("genreFilter").innerHTML='<option value="">All genres</option>'+state.genres.map(g=>'<option value="'+g.id+'">'+escapeHtml(g.name)+'</option>').join("");
}
async function api(path){
 const response=await fetch(API_BASE+path,{headers:{Authorization:"Bearer "+state.token,accept:"application/json"}});
 if(!response.ok){let message="TMDB request failed ("+response.status+")";try{const body=await response.json();if(body.status_message)message=body.status_message}catch(e){}throw new Error(message)}
 return response.json();
}
function queryForView(){
 const lang=state.language?"&with_original_language="+encodeURIComponent(state.language):"";
 const genre=state.genre?"&with_genres="+encodeURIComponent(state.genre):"";
 const sort="&sort_by="+encodeURIComponent(state.sort);
 if(state.view==="trending")return "/trending/movie/week?language=en-US&page="+state.page;
 if(state.view==="upcoming")return "/movie/upcoming?region=IN&language=en-US&page="+state.page;
 if(state.view==="now_playing")return "/movie/now_playing?region=IN&language=en-US&page="+state.page;
 if(state.view==="popular")return "/movie/popular?region=IN&language=en-US&page="+state.page;
 return "/discover/movie?include_adult=false&include_video=false&language=en-US&page="+state.page+sort+lang+genre;
}
async function loadMovies(append){
 if(!state.token){state.source="demo";state.movies=DEMO.slice();state.page=1;state.totalPages=1;render();return}
 if(state.loading)return;state.loading=true;$("resultCount").textContent="LOADING MOVIES…";$("loadMore").disabled=true;
 try{
  let data;
  if(state.search){data=await api("/search/movie?include_adult=false&language=en-US&page="+state.page+"&query="+encodeURIComponent(state.search))}
  else data=await api(queryForView());
  const results=(data.results||[]).filter(m=>m.poster_path||m.backdrop_path);
  state.movies=append?state.movies.concat(results):results;
  state.totalPages=Math.min(Number(data.total_pages||1),500);state.source="tmdb";render();
 }catch(error){toast(error.message+" — showing demo movies.");if(!state.movies.length)state.movies=DEMO.slice();state.source="demo";render()}
 finally{state.loading=false;$("loadMore").disabled=false}
}
async function loadGenres(){if(!state.token)return;try{const data=await api("/genre/movie/list?language=en");if(data.genres&&data.genres.length){state.genres=data.genres;populateGenres()}}catch(e){toast("Could not load genres: "+e.message)}}
function changeView(view){
 state.view=view;state.page=1;state.search="";$("searchInput").value="";state.genre="";state.language="";$("genreFilter").value="";$("languageFilter").value="";loadMovies(false);updateNav();document.querySelector(".main-nav")?.classList.remove("open");
}
async function showDetails(id){
 const movie=state.movies.find(m=>String(m.id)===String(id))||DEMO.find(m=>String(m.id)===String(id));if(!movie)return;
 state.details=movie;state.videoKey=null;
 const backdrop=backdropUrl(movie.backdrop_path||movie.poster_path);
 $("detailContent").innerHTML='<div class="detail-hero" style="background-image:url(\''+escapeHtml(backdrop)+'\')"><div class="detail-hero-content"><div class="modal-eyebrow">JMB CINEMAS PRESENTS</div><h2>'+escapeHtml(movie.title||movie.name)+'</h2><div class="detail-detail-meta"><span class="detail-rating">★ '+Number(movie.vote_average||0).toFixed(1)+'/10</span><span>'+escapeHtml(yearOf(movie))+'</span><span>'+escapeHtml((LANGS[movie.original_language]||movie.original_language||"").toUpperCase())+'</span></div></div></div><div class="detail-body"><p class="detail-overview">'+escapeHtml(movie.overview||"No description is available for this movie yet.")+'</p><div class="detail-actions"><button class="primary-button" id="trailerButton">▶ Watch trailer</button><a class="secondary-button" href="https://www.themoviedb.org/movie/'+encodeURIComponent(movie.id)+'/watch?locale=IN" target="_blank" rel="noopener">Find where to watch ↗</a><button class="secondary-button" id="detailSave">'+(savedSet().has(String(movie.id))?"♥ Saved to my list":"♡ Add to my list")+'</button></div><div id="trailerArea"></div><div class="detail-facts"><span>GENRE<b>'+escapeHtml(genreNames(movie))+'</b></span><span>RELEASE DATE<b>'+escapeHtml(movie.release_date||"Not announced")+'</b></span><span>LANGUAGE<b>'+escapeHtml((LANGS[movie.original_language]||movie.original_language||"Unknown").toUpperCase())+'</b></span></div></div>';
 $("detailModal").classList.remove("hidden");document.body.style.overflow="hidden";
 $("trailerButton").addEventListener("click",loadTrailer);
 $("detailSave").addEventListener("click",()=>{toggleSave(movie.id);$("detailSave").textContent=savedSet().has(String(movie.id))?"♥ Saved to my list":"♡ Add to my list"});
}
async function loadTrailer(){
 const area=$("trailerArea");if(!state.token){area.innerHTML='<p class="settings-help">Connect TMDB in settings to load official trailer results. You can also search for this movie’s trailer on YouTube.</p><a class="secondary-button" href="https://www.youtube.com/results?search_query='+encodeURIComponent((state.details.title||"")+" official trailer")+'" target="_blank" rel="noopener">Search YouTube ↗</a>';return}
 try{const data=await api("/movie/"+state.details.id+"/videos?language=en-US");const video=(data.results||[]).find(v=>v.site==="YouTube"&&v.type==="Trailer")||(data.results||[]).find(v=>v.site==="YouTube");if(!video){area.innerHTML='<p class="settings-help">No trailer is listed for this title.</p>';return}area.innerHTML='<div class="trailer-frame"><iframe title="Movie trailer" width="100%" height="260" src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(video.key)+'" allow="accelerometer;autoplay;encrypted-media;gyroscope;picture-in-picture" allowfullscreen loading="lazy"></iframe></div>'}
 catch(e){area.innerHTML='<p class="settings-help">Trailer could not be loaded. Try searching on YouTube.</p>'}
}
function toggleSave(id){
 let saved=getSaved().map(String);const key=String(id);if(saved.includes(key)){saved=saved.filter(v=>v!==key);toast("Removed from your watchlist")}else{saved.push(key);toast("Added to your watchlist ♥")}
 localStorage.setItem("jmb_watchlist",JSON.stringify(saved));updateCount();render();
}
function openSettings(){$("tokenInput").value=state.token;$("settingsStatus").textContent="";$("settingsModal").classList.remove("hidden");document.body.style.overflow="hidden"}
function closeModal(id){$(id).classList.add("hidden");if($("detailModal").classList.contains("hidden")&&$("settingsModal").classList.contains("hidden"))document.body.style.overflow=""}
function saveToken(){
 const token=$("tokenInput").value.trim();if(!token){$("settingsStatus").textContent="Paste your TMDB Read Access Token first.";return}
 state.token=token;localStorage.setItem("jmb_tmdb_token",token);state.page=1;state.view="home";$("settingsStatus").textContent="Connecting…";
 loadGenres().then(()=>loadMovies(false).then(()=>{closeModal("settingsModal");toast("Movie database connected successfully ✦")}));
}
let searchTimer;
$("searchInput").addEventListener("input",event=>{state.search=event.target.value.trim();clearTimeout(searchTimer);searchTimer=setTimeout(()=>{state.page=1;if(state.token)loadMovies(false);else render()},state.token?450:80)});
$("filterToggle").addEventListener("click",()=>$("filterPanel").classList.toggle("open"));
$("genreFilter").addEventListener("change",event=>{state.genre=event.target.value;state.page=1;loadMovies(false)});
$("languageFilter").addEventListener("change",event=>{state.language=event.target.value;state.page=1;loadMovies(false)});
$("sortFilter").addEventListener("change",event=>{state.sort=event.target.value;state.page=1;loadMovies(false)});
$("clearFilters").addEventListener("click",()=>{state.genre="";state.language="";state.sort="popularity.desc";$("genreFilter").value="";$("languageFilter").value="";$("sortFilter").value=state.sort;loadMovies(false)});
$("resetSearch").addEventListener("click",()=>{$("searchInput").value="";state.search="";state.genre="";state.language="";loadMovies(false)});
$("loadMore").addEventListener("click",()=>{state.page++;loadMovies(true)});
$("heroExplore").addEventListener("click",()=>$("catalog").scrollIntoView({behavior:"smooth"}));
$("heroInfo").addEventListener("click",()=>toast("Discover films, save favourites and use official watch links."));
$("openSettings").addEventListener("click",openSettings);$("bannerConnect").addEventListener("click",openSettings);$("saveToken").addEventListener("click",saveToken);
$("removeToken").addEventListener("click",()=>{state.token="";localStorage.removeItem("jmb_tmdb_token");state.view="home";state.search="";$("searchInput").value="";state.movies=DEMO.slice();state.source="demo";closeModal("settingsModal");render();toast("Demo mode enabled")});
$("mobileMenu").addEventListener("click",()=>document.querySelector(".main-nav")?.classList.toggle("open"));
document.querySelectorAll("[data-view]").forEach(button=>button.addEventListener("click",()=>changeView(button.dataset.view)));
document.body.addEventListener("click",event=>{
 const save=event.target.closest("[data-save]");if(save){event.stopPropagation();toggleSave(save.dataset.save);return}
 const card=event.target.closest("[data-open]");if(card)showDetails(card.dataset.open);
 const close=event.target.closest("[data-close]");if(close)closeModal(close.dataset.close);
});
document.body.addEventListener("keydown",event=>{if((event.key==="Enter"||event.key===" ")&&event.target.matches("[data-open]")){event.preventDefault();showDetails(event.target.dataset.open)}});
document.querySelectorAll(".modal-backdrop").forEach(backdrop=>backdrop.addEventListener("click",event=>{if(event.target===backdrop)closeModal(backdrop.id)}));
document.addEventListener("keydown",event=>{if(event.key==="Escape"){closeModal("detailModal");closeModal("settingsModal")}if(event.key==="/"&&!/input|textarea/i.test(document.activeElement.tagName)){event.preventDefault();$("searchInput").focus()}});
$("year").textContent=new Date().getFullYear();
$("heroArt").style.backgroundImage="url("+JSON.stringify(backdropUrl(DEMO[1].backdrop_path))+")";populateGenres();updateCount();render();
if(state.token){$("databaseBanner").classList.add("hidden");loadGenres().then(()=>loadMovies(false))}
})();