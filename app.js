(function(){
"use strict";
const API_BASE="https://api.themoviedb.org/3", IMG="https://image.tmdb.org/t/p/";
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
const LANGS={en:"English",ml:"Malayalam",ta:"Tamil",hi:"Hindi",te:"Telugu",kn:"Kannada",ja:"Japanese",ko:"Korean",es:"Spanish",fr:"French",zh:"Chinese"};
const COUNTRIES={IN:"India",US:"United States",GB:"United Kingdom",CA:"Canada",AU:"Australia"};
const state={view:"home",movies:DEMO.slice(),page:1,totalPages:1,token:localStorage.getItem("jmb_tmdb_token")||"",genres:GENRES,search:"",genre:"",language:"",year:"",rating:"",region:"IN",sort:"popularity.desc",provider:"",availability:"",providers:[],providerRequest:0,loading:false,request:0,source:"demo",detail:null,heroMovie:null,shelves:{trending:[],topRated:[],indian:[],nowPlaying:[]},shelvesLoading:false,shelvesRequest:0,searchingSuggestions:false};
const $=id=>document.getElementById(id);
const esc=v=>String(v==null?"":v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const yr=m=>m.release_date?String(m.release_date).slice(0,4):"TBA";
const poster=p=>p?IMG+"w500"+p:"";
const backdrop=p=>p?IMG+"w1280"+p:"";
const savedKey="jmb_watchlist_data";
const cache=new Map(DEMO.map(m=>[String(m.id),m]));
function getSaved(){
 try{
  const list=JSON.parse(localStorage.getItem(savedKey)||"null");
  if(Array.isArray(list))return list;
  const ids=JSON.parse(localStorage.getItem("jmb_watchlist")||"[]");
  return ids.map(id=>cache.get(String(id))||{id:Number(id),title:"Saved movie"});
 }catch(e){return []}
}
function saveSaved(list){
 localStorage.setItem(savedKey,JSON.stringify(list.slice(0,200)));
 localStorage.setItem("jmb_watchlist",JSON.stringify(list.slice(0,200).map(m=>m.id)));
}
function savedIds(){return new Set(getSaved().map(m=>String(m.id)))}
function getRecent(){
 try{return JSON.parse(localStorage.getItem("jmb_recent_movies")||"[]").filter(Boolean).slice(0,12)}catch(e){return []}
}
function addRecent(movie){
 const list=getRecent().filter(m=>String(m.id)!==String(movie.id));
 list.unshift({id:movie.id,title:movie.title||movie.name||"Movie",original_title:movie.original_title||movie.title||"",overview:movie.overview||"",poster_path:movie.poster_path||null,backdrop_path:movie.backdrop_path||null,release_date:movie.release_date||"",vote_average:movie.vote_average||0,genre_ids:movie.genre_ids||[],original_language:movie.original_language||"en"});
 localStorage.setItem("jmb_recent_movies",JSON.stringify(list.slice(0,12)));
 cache.set(String(movie.id),movie);
 if(state.view==="home"&&!state.search)renderShelfRow("shelfRecent",getRecent(),"Movies you open will appear here.");
}

function toast(message){
 const n=$("toast");n.textContent=message;n.classList.add("show");clearTimeout(toast.timer);
 toast.timer=setTimeout(()=>n.classList.remove("show"),2600);
}
function updateCount(){$("watchCount").textContent=getSaved().length}
function genreNames(m){return (m.genre_ids||[]).map(id=>state.genres.find(g=>Number(g.id)===Number(id))?.name||"").filter(Boolean).slice(0,3).join(" · ")||"FEATURED FILM"}
function findMovie(id){return state.movies.find(m=>String(m.id)===String(id))||getSaved().find(m=>String(m.id)===String(id))||getRecent().find(m=>String(m.id)===String(id))||cache.get(String(id))||null}
function renderCard(m){
 const isSaved=savedIds().has(String(m.id)),title=esc(m.title||m.name||"Untitled");
 const rating=Number(m.vote_average||0).toFixed(1),language=(LANGS[m.original_language]||m.original_language||"Film").toUpperCase();
 return '<article class="movie-card" tabindex="0" role="button" aria-label="View '+title+'" data-open="'+esc(m.id)+'"><div class="poster-wrap">'+
 (m.poster_path?'<img loading="lazy" src="'+esc(poster(m.poster_path))+'" alt="'+title+' poster">':'')+
 '<div class="poster-fallback"><strong>'+title+'</strong><small>'+esc(yr(m))+' · JMB CINEMAS</small></div>'+
 '<div class="poster-top"><span class="rating-pill">★ '+rating+'</span><button class="save-button '+(isSaved?"saved":"")+'" data-save="'+esc(m.id)+'" aria-label="'+(isSaved?"Remove from":"Add to")+' watchlist">'+(isSaved?"♥":"♡")+'</button></div>'+
 '<div class="poster-overlay"><span>VIEW DETAILS</span><b>↗</b></div></div><div class="movie-info"><h3 class="movie-title">'+title+'</h3><div class="movie-meta"><span>'+esc(yr(m))+'</span><span class="dot"></span><span class="movie-language">'+esc(language)+'</span></div></div></article>';
}
function setHeading(){
 const h={
 home:["Explore all <em>movies.</em>","HANDPICKED FOR YOUR NEXT MOVIE NIGHT","A growing universe of films, all in one place."],
 trending:["What’s <em>trending.</em>","THE MOVIES EVERYONE IS TALKING ABOUT","Popular with movie fans this week."],
 popular:["Crowd <em>favourites.</em>","POPULAR MOVIES","Discover films people are watching."],
 now_playing:["Now in <em>cinemas.</em>","CURRENT THEATRICAL RELEASES","Find movies currently showing."],
 top_rated:["The highest <em>rated.</em>","MOVIE LOVERS’ FAVOURITES","Highly rated films from around the world."],
 india:["Indian <em>cinema.</em>","STORIES FROM ACROSS INDIA","Discover Malayalam, Tamil, Hindi, Telugu and more."],
 upcoming:["Coming <em>soon.</em>","YOUR NEXT BIG SCREEN DISCOVERIES","Keep an eye on films arriving soon."],
 watchlist:["Your <em>watchlist.</em>","YOUR SAVED MOVIE COLLECTION","All the films you have saved, together."]
 }[state.view]||["Explore the <em>collection.</em>","MOVIE COLLECTION",""];
 $("sectionTitle").innerHTML=state.search?"Search <em>results.</em>":h[0];
 $("sectionOverline").textContent=state.search?"MOVIE SEARCH":h[1];
 $("sectionSubtitle").textContent=state.search?"Results matching your search.":h[2];
}
function updateNav(){
 document.querySelectorAll(".nav-link,.quick-chip[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===state.view));
 document.querySelectorAll(".quick-chip[data-view]").forEach(b=>b.classList.toggle("selected",b.dataset.view===state.view));
 document.querySelectorAll(".language-chip").forEach(b=>b.classList.toggle("selected",b.dataset.language===state.language));
}
function localFilters(list){
 if(state.search&&(!state.token||state.view==="watchlist"))list=list.filter(m=>(m.title||m.name||"").toLowerCase().includes(state.search.toLowerCase()));
 if(state.genre)list=list.filter(m=>(m.genre_ids||[]).map(Number).includes(Number(state.genre)));
 if(state.language)list=list.filter(m=>m.original_language===state.language);
 if(state.year)list=list.filter(m=>yr(m)===state.year);
 if(state.rating)list=list.filter(m=>Number(m.vote_average||0)>=Number(state.rating));
 return list;
}
function render(){
 const progress=$("globalProgress");
 if(progress)progress.classList.toggle("active",!!state.loading);
 setHeading();
 renderShelves();renderGenreChips();
 const list=localFilters(state.view==="watchlist"?getSaved():state.movies.slice());
 $("movieGrid").innerHTML=list.map(renderCard).join("");
 $("movieGrid").setAttribute("aria-busy",state.loading?"true":"false");
 document.querySelectorAll(".poster-wrap img").forEach(img=>{
  img.addEventListener("load",()=>img.closest(".poster-wrap")?.classList.add("has-poster"),{once:true});
  if(img.complete&&img.naturalWidth)img.closest(".poster-wrap")?.classList.add("has-poster");
 });
 $("emptyState").classList.toggle("hidden",list.length>0||state.loading);
 $("emptyTitle").textContent=state.view==="watchlist"?"Your watchlist is waiting":state.search?"No matching movies":"No movies found";
 $("emptyDescription").textContent=state.view==="watchlist"?"Save movies with the heart button and they will stay here on this device.":"Try another title or clear your filters.";
 $("resultCount").textContent=state.loading?"LOADING…":state.view==="watchlist"?list.length+" SAVED MOVIES":state.source==="tmdb"?list.length+" MOVIES SHOWN":"STARTER COLLECTION";
 $("loadMore").classList.toggle("hidden",!(state.token&&state.page<state.totalPages&&state.view!=="watchlist"));
 $("databaseBanner").classList.toggle("hidden",!!state.token);
 $("catalog").classList.toggle("is-loading",state.loading);
 updateCount();updateNav();renderSearchSuggestions();
}

function renderShelfRow(id,items,emptyText){
 const node=$(id);if(!node)return;
 if(state.shelvesLoading){
  node.innerHTML='<div class="shelf-placeholder"><span class="loading-spinner"></span> Loading this collection…</div>';return;
 }
 if(!items||!items.length){
  node.innerHTML='<div class="shelf-placeholder">'+esc(emptyText)+'</div>';return;
 }
 items.slice(0,12).forEach(movie=>cache.set(String(movie.id),movie));
 node.innerHTML=items.slice(0,12).map(renderCard).join("");
 node.querySelectorAll(".poster-wrap img").forEach(img=>{
  img.addEventListener("load",()=>img.closest(".poster-wrap")?.classList.add("has-poster"),{once:true});
  if(img.complete&&img.naturalWidth)img.closest(".poster-wrap")?.classList.add("has-poster");
 });
}
function renderShelves(){
 const visible=state.view==="home"&&!state.search;
 $("homeShelves").classList.toggle("hidden",!visible);
 $("genreExplore").classList.toggle("hidden",!visible);
 if(!visible)return;
 const demoTop=[...DEMO].sort((a,b)=>Number(b.vote_average||0)-Number(a.vote_average||0)).slice(0,8);
 renderShelfRow("shelfTrending",state.shelves.trending.length?state.shelves.trending:DEMO.slice(0,8),"Connect the movie database to explore current trends.");
 renderShelfRow("shelfTopRated",state.shelves.topRated.length?state.shelves.topRated:demoTop,"Connect the movie database to see more top-rated films.");
 renderShelfRow("shelfIndian",state.shelves.indian,"Connect TMDB to explore Malayalam, Tamil, Hindi, Telugu and Kannada films.");
 renderShelfRow("shelfNowPlaying",state.shelves.nowPlaying.length?state.shelves.nowPlaying:DEMO.slice(3,10),"Connect the movie database to see current cinema releases.");
 renderShelfRow("shelfRecent",getRecent(),"Movies you open will appear here.");
}
function renderGenreChips(){
 const node=$("genreChips");if(!node)return;
 const current=state.genres.slice().sort((a,b)=>a.name.localeCompare(b.name)).slice(0,12);
 node.innerHTML=current.map(g=>'<button class="genre-chip '+(String(state.genre)===String(g.id)?"selected":"")+'" data-genre-pick="'+esc(g.id)+'" aria-pressed="'+(String(state.genre)===String(g.id))+'">'+esc(g.name)+' <span>↗</span></button>').join("");
}


async function loadProviders(){
 if(!state.token){$("providerFilter").innerHTML='<option value="">Connect database for services</option>';return}
 const select=$("providerFilter"),request=++state.providerRequest;
 select.innerHTML='<option value="">Loading services…</option>';
 try{
  const data=await api("/watch/providers/movie?watch_region="+encodeURIComponent(state.region)+"&language=en-US");
  if(request!==state.providerRequest)return;
  state.providers=(data.results||[]).slice().sort((a,b)=>Number(a.display_priority||999)-Number(b.display_priority||999));
  select.innerHTML='<option value="">Any service</option>'+state.providers.map(p=>'<option value="'+esc(p.provider_id)+'">'+esc(p.provider_name)+'</option>').join("");
  select.value=state.provider||"";
 }catch(e){
  if(request!==state.providerRequest)return;
  select.innerHTML='<option value="">Services unavailable</option>';
  toast("Streaming services could not load for this region.");
 }
}
async function loadHomeShelves(){
 if(state.view!=="home"||state.search)return;
 const request=++state.shelvesRequest;
 if(!state.token){
  state.shelves={trending:DEMO.slice(0,8),topRated:[...DEMO].sort((a,b)=>Number(b.vote_average||0)-Number(a.vote_average||0)).slice(0,8),indian:[],nowPlaying:DEMO.slice(3,10)};
  state.shelvesLoading=false;renderShelves();return;
 }
 state.shelvesLoading=true;renderShelves();
 const indianQuery="/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&region=IN&sort_by=popularity.desc&with_original_language=ml%7Cta%7Chi%7Cte%7Ckn";
 const requests=await Promise.allSettled([
  api("/trending/movie/week?language=en-US&page=1"),
  api("/movie/top_rated?language=en-US&page=1"),
  api(indianQuery),
  api("/movie/now_playing?region=IN&language=en-US&page=1")
 ]);
 if(request!==state.shelvesRequest)return;
 const getResults=result=>result.status==="fulfilled"?(result.value.results||[]).filter(m=>!m.adult&&(m.poster_path||m.backdrop_path)): [];
 state.shelves={
  trending:getResults(requests[0]).slice(0,12),
  topRated:getResults(requests[1]).slice(0,12),
  indian:getResults(requests[2]).slice(0,12),
  nowPlaying:getResults(requests[3]).slice(0,12)
 };
 state.shelvesLoading=false;renderShelves();
 if(requests.every(result=>result.status==="rejected"))toast("Collections could not refresh. Check your TMDB connection.");
}
function renderSearchSuggestions(){
 const panel=$("searchSuggestions"),input=$("searchInput");
 if(!state.search||document.activeElement!==input){
  panel.classList.add("hidden");input.setAttribute("aria-expanded","false");return;
 }
 if(state.searchingSuggestions){
  panel.innerHTML='<div class="suggestion-message">Searching movie titles…</div>';
 }else{
  const query=state.search.toLowerCase();
  const results=state.movies.filter(m=>(m.title||m.name||"").toLowerCase().includes(query)).slice(0,6);
  panel.innerHTML=results.length?results.map(m=>'<button class="search-suggestion" type="button" role="option" data-suggestion="'+esc(m.id)+'">'+
   (m.poster_path?'<img src="'+esc(poster(m.poster_path))+'" alt="" loading="lazy">':'<span class="suggestion-placeholder">✦</span>')+
   '<span><b>'+esc(m.title||m.name||"Untitled")+'</b><small>'+esc(yr(m))+' · '+esc(LANGS[m.original_language]||"Movie")+'</small></span><span class="suggestion-arrow">↗</span></button>').join(""):'<div class="suggestion-message">No matching suggestions yet. Press Enter to search.</div>';
 }
 panel.classList.remove("hidden");input.setAttribute("aria-expanded","true");
}
function populateGenres(){$("genreFilter").innerHTML='<option value="">All genres</option>'+state.genres.map(g=>'<option value="'+g.id+'">'+esc(g.name)+'</option>').join("")}
function populateYears(){
 const now=new Date().getFullYear();
 $("yearFilter").innerHTML='<option value="">Any year</option>'+Array.from({length:now-1949},(_,i)=>now-i).map(y=>'<option value="'+y+'">'+y+'</option>').join("");
}
async function api(path){
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),18000);
 try{
  const res=await fetch(API_BASE+path,{cache:"no-store",headers:{Authorization:"Bearer "+state.token,accept:"application/json"},signal:controller.signal});
  if(!res.ok){let msg="TMDB request failed ("+res.status+")";try{const j=await res.json();if(j.status_message)msg=j.status_message}catch(e){}throw new Error(msg)}
  return await res.json();
 }finally{clearTimeout(timeout)}
}
function discoverQuery(){
 const p=new URLSearchParams({include_adult:"false",include_video:"false",language:"en-US",page:String(state.page),region:state.region,sort_by:state.sort});
 if(state.genre)p.set("with_genres",state.genre);
 if(state.language)p.set("with_original_language",state.language);
 if(state.year)p.set("primary_release_year",state.year);
 if(state.rating)p.set("vote_average.gte",state.rating);
 if(state.provider)p.set("with_watch_providers",state.provider);
 if(state.availability)p.set("with_watch_monetization_types",state.availability);
 if(state.provider||state.availability)p.set("watch_region",state.region);
 if(state.view==="india"&&!state.language)p.set("with_original_language","ml|ta|hi|te|kn");
 if(state.view==="top_rated"){p.set("sort_by","vote_average.desc");p.set("vote_count.gte","300")}
 if(state.view==="popular")p.set("sort_by","popularity.desc");
 return "/discover/movie?"+p.toString();
}
function queryForView(){
 if(state.search)return "/search/movie?include_adult=false&language=en-US&page="+state.page+"&query="+encodeURIComponent(state.search);
 const advanced=!!(state.genre||state.language||state.year||state.rating||state.provider||state.availability);
 if(state.view==="trending"&&!advanced)return "/trending/movie/week?language=en-US&page="+state.page;
 if(state.view==="upcoming"&&!advanced)return "/movie/upcoming?region="+state.region+"&language=en-US&page="+state.page;
 if(state.view==="now_playing"&&!advanced)return "/movie/now_playing?region="+state.region+"&language=en-US&page="+state.page;
 if(state.view==="popular"&&!advanced&&state.sort==="popularity.desc")return "/movie/popular?region="+state.region+"&language=en-US&page="+state.page;
 return discoverQuery();
}
async function loadGenres(){
 if(!state.token)return;
 try{const d=await api("/genre/movie/list?language=en");if(d.genres?.length){state.genres=d.genres;populateGenres()}}
 catch(e){toast("Could not refresh genres: "+e.message)}
}
async function loadMovies(append){
 if(state.view==="watchlist"){await loadWatchlist();return}
 if(!state.token){state.source="demo";state.page=1;state.totalPages=1;state.movies=DEMO.slice();state.searchingSuggestions=false;render();return}
 const request=++state.request;state.loading=true;render();
 try{
  const d=await api(queryForView());if(request!==state.request)return;
  const found=(d.results||[]).filter(m=>!m.adult&&(m.poster_path||m.backdrop_path));
  state.movies=append?state.movies.concat(found):found;
  state.totalPages=Math.min(Number(d.total_pages||1),500);state.source="tmdb";state.searchingSuggestions=false;
  if(!append&&found[0])setHero(found[0]);
 }catch(e){
  if(request!==state.request)return;
  toast(e.name==="AbortError"?"The movie service took too long. Please try again.":e.message);
  if(!append)state.movies=DEMO.slice();
  state.source="demo";state.totalPages=1;state.searchingSuggestions=false;
 }finally{if(request===state.request){state.loading=false;render()}}
}
async function loadWatchlist(){
 const request=++state.request;
 const items=getSaved();state.movies=items;
 if(!state.token){state.source="saved";render();return}
 const missing=items.filter(m=>!m.title||m.title==="Saved movie");
 if(missing.length){
  state.loading=true;render();
  const resolved=await Promise.all(missing.map(async m=>{try{return await api("/movie/"+encodeURIComponent(m.id)+"?language=en-US")}catch(e){return m}}));
  const map=new Map(items.map(m=>[String(m.id),m]));resolved.forEach(m=>map.set(String(m.id),m));
  if(request!==state.request)return;
  const merged=items.map(m=>map.get(String(m.id))||m);saveSaved(merged);state.movies=merged;
 }
 if(request!==state.request)return;
 state.loading=false;state.source="saved";render();
}
function setHero(m){
 if(!m)return;const art=backdrop(m.backdrop_path||m.poster_path);
 if(art)$("heroArt").style.backgroundImage="url("+JSON.stringify(art)+")";
 $("heroKicker").textContent=(yr(m)+" · "+(LANGS[m.original_language]||"FEATURED FILM")).toUpperCase();
 $("heroTitle").innerHTML=esc(m.title||"A world of stories")+'<br><em>starts here.</em>';
 $("heroDescription").textContent=m.overview||"Discover remarkable stories, save your favourites and find official watch options.";
 state.heroMovie=m;
}
function openSettings(){$("tokenInput").value=state.token;$("settingsStatus").textContent="";$("settingsModal").classList.remove("hidden");document.body.style.overflow="hidden"}

// JMB CINEMAS playback catalogue. Only add videos JMB owns or is licensed to stream.
// Example: "27205": "https://media.example.com/licensed/inception.mp4"
const MEDIA_LIBRARY={};
function openCinemaPlayer(source,title){
 const modal=$("playerModal"),screen=$("playerScreen");$("playerSubtitle").textContent=(title||"JMB CINEMAS").toUpperCase();screen.innerHTML="";
 const showMessage=(heading,message,small)=>{const panel=document.createElement("div");panel.className="player-unavailable";panel.innerHTML='<div class="player-unavailable-mark">JMB</div><span class="player-unavailable-kicker">JMB CINEMAS · VIDEO LIBRARY</span><h2></h2><p></p><small></small><button class="player-back-button" type="button">Back to movie details</button>';panel.querySelector("h2").textContent=heading;panel.querySelector("p").textContent=message;panel.querySelector("small").textContent=small||"";panel.querySelector("button").addEventListener("click",closeCinemaPlayer);screen.appendChild(panel)};
 if(!source){showMessage("Not in the JMB library yet","This title does not have a playable video in the JMB CINEMAS library yet.","When a licensed video is added, Watch Now will play it right here.");}
 else{const entry=typeof source==="string"?{url:source,type:"file"}:source;let safe=null;try{safe=new URL(entry.url||"",location.href)}catch(e){}
  if(!safe||!/^https?:$/.test(safe.protocol)){showMessage("Video unavailable","The video address is missing or invalid.","Please check the JMB video library entry.");}
  else{const video=document.createElement("video");video.className="jmb-video";video.controls=true;video.autoplay=true;video.playsInline=true;video.preload="metadata";video.setAttribute("aria-label",title||"JMB CINEMAS video");const sourceNode=document.createElement("source");sourceNode.src=safe.href;sourceNode.type=entry.type==="webm"?"video/webm":"video/mp4";video.appendChild(sourceNode);const loading=document.createElement("div");loading.className="player-loading";loading.innerHTML='<span class="loading-spinner"></span><b>Preparing your movie…</b>';screen.append(loading,video);video.addEventListener("canplay",()=>loading.remove(),{once:true});video.addEventListener("error",()=>{loading.remove();video.remove();showMessage("We couldn't play this video","The video host did not return a playable file. Please try again later.","The video must allow playback from movies.jmbhost.qzz.io and support browser video playback.");},{once:true});const attempt=video.play();if(attempt&&typeof attempt.catch==="function")attempt.catch(()=>{loading.querySelector("b").textContent="Tap play to start your movie";});}
 }
 modal.classList.remove("hidden");document.body.style.overflow="hidden";$("closePlayer").focus({preventScroll:true});
}
function closeCinemaPlayer(){
 const video=$("playerScreen").querySelector("video");if(video){video.pause();video.removeAttribute("src");video.load()}
 $("playerModal").classList.add("hidden");$("playerScreen").innerHTML='<div class="player-empty">Select a movie and press Watch now.</div>';
 if($("detailModal").classList.contains("hidden")&&$("settingsModal").classList.contains("hidden"))document.body.style.overflow="";
}
function closeModal(id){$(id).classList.add("hidden");if(id==="detailModal"&&!$("playerModal").classList.contains("hidden"))closeCinemaPlayer();if($("detailModal").classList.contains("hidden")&&$("settingsModal").classList.contains("hidden")&&$("playerModal").classList.contains("hidden"))document.body.style.overflow=""}
async function saveToken(){
 const token=$("tokenInput").value.trim();if(!token){$("settingsStatus").textContent="Paste your TMDB Read Access Token first.";return}
 $("settingsStatus").textContent="Checking your token…";const old=state.token;state.token=token;
 try{
  const d=await api("/genre/movie/list?language=en");if(!d.genres)throw new Error("The API did not return movie genres.");
  localStorage.setItem("jmb_tmdb_token",token);state.genres=d.genres;populateGenres();
  state.view="home";state.page=1;state.search="";$("searchInput").value="";
  closeModal("settingsModal");toast("Movie universe connected successfully ✦");await loadProviders();await loadMovies(false);loadHomeShelves();
 }catch(e){state.token=old;$("settingsStatus").textContent=e.message}
}
function toggleSave(m){
 if(!m)return;const list=getSaved(),id=String(m.id),at=list.findIndex(x=>String(x.id)===id);
 if(at>=0){list.splice(at,1);toast("Removed from your watchlist")}
 else{
  list.unshift({id:m.id,title:m.title||m.name||"Saved movie",original_title:m.original_title||m.title||"",overview:m.overview||"",poster_path:m.poster_path||null,backdrop_path:m.backdrop_path||null,release_date:m.release_date||"",vote_average:m.vote_average||0,genre_ids:m.genre_ids||((m.genres||[]).map(g=>g.id)),original_language:m.original_language||"en"});
  toast("Added to your watchlist ♥");
 }
 saveSaved(list);updateCount();if(state.view==="watchlist"){state.movies=getSaved();render()}else render();
}
function providerGroup(title,items){
 if(!Array.isArray(items)||!items.length)return "";
 return '<div class="provider-group"><b>'+esc(title)+'</b><div class="provider-list">'+items.slice(0,8).map(p=>'<div class="provider-item">'+(p.logo_path?'<img loading="lazy" src="'+esc(IMG+"w92"+p.logo_path)+'" alt="">':'')+'<span>'+esc(p.provider_name)+'</span></div>').join("")+'</div></div>';
}
function miniMovies(items){
 if(!items?.length)return "";
 return '<div class="detail-recommendations"><div class="detail-section-title"><span>MORE TO DISCOVER</span><b>Similar movies</b></div><div class="mini-movie-row">'+items.slice(0,6).map(m=>{
  cache.set(String(m.id),m);
  return '<button class="mini-movie" data-open="'+esc(m.id)+'"><span class="mini-poster">'+(m.poster_path?'<img loading="lazy" src="'+esc(poster(m.poster_path))+'" alt="">':'<span>JMB</span>')+'</span><b>'+esc(m.title||"Movie")+'</b><small>'+esc(yr(m))+'</small></button>';
 }).join("")+'</div></div>';
}
function renderDetails(movie,d){
 const backdropPath=backdrop(d.backdrop_path||d.poster_path);
 const cast=(d.credits?.cast||[]).slice(0,8),directors=(d.credits?.crew||[]).filter(p=>p.job==="Director").slice(0,2);
 const mediaSource=MEDIA_LIBRARY[String(d.id)]||null;
 const recommended=(d.recommendations?.results||[]).filter(m=>!m.adult),similar=(d.similar?.results||[]).filter(m=>!m.adult),related=recommended.length?recommended:similar;
 const title=esc(d.title||d.original_title||"Movie details");
 $("detailContent").innerHTML=
 '<div class="detail-hero" style="background-image:url('+JSON.stringify(backdropPath||"")+')"><div class="detail-hero-content"><div class="modal-eyebrow">JMB CINEMAS PRESENTS</div><h2>'+title+'</h2><div class="detail-detail-meta"><span class="detail-rating">★ '+Number(d.vote_average||0).toFixed(1)+'/10</span><span>'+esc(yr(d))+'</span><span>'+esc((LANGS[d.original_language]||d.original_language||"").toUpperCase())+'</span><span>'+esc(d.runtime?d.runtime+" min":"")+'</span></div></div></div>'+
 '<div class="detail-body"><p class="detail-overview">'+esc(d.overview||"No description is available for this movie yet.")+'</p>'+
 '<div class="detail-actions"><button class="primary-button" id="watchNowButton">▶ Watch now</button><button class="secondary-button" id="detailSave">'+(savedIds().has(String(d.id))?"♥ Saved to my list":"♡ Add to my list")+'</button></div>'+
 '<div class="jmb-library-note"><span>JMB CINEMAS PLAYER</span><p>'+(mediaSource?'Ready to play in the JMB video library.':'This title is not available in the JMB library yet. Licensed videos will play here when added.')+'</p></div>'+
 '<div class="detail-facts">'+(directors.length?'<span>DIRECTOR<b>'+esc(directors.map(p=>p.name).join(", "))+'</b></span>':'')+'<span>GENRE<b>'+esc((d.genres||[]).map(g=>g.name).join(" · ")||genreNames(d))+'</b></span><span>RELEASE DATE<b>'+esc(d.release_date||"Not announced")+'</b></span></div>'+
 (cast.length?'<div class="detail-cast"><div class="detail-section-title"><span>THE PEOPLE BEHIND THE STORY</span><b>Top cast</b></div><div class="cast-row">'+cast.map(p=>'<div class="cast-person">'+(p.profile_path?'<img loading="lazy" src="'+esc(IMG+"w185"+p.profile_path)+'" alt="">':'<div class="cast-placeholder">✦</div>')+'<b>'+esc(p.name)+'</b><small>'+esc(p.character||"Cast")+'</small></div>').join("")+'</div></div>':'')+
 miniMovies(related)+'<div class="detail-facts detail-bottom-facts"><span>DATA SOURCE<b>THE MOVIE DATABASE</b></span><span>PLAYBACK<b>JMB CINEMAS VIDEO LIBRARY</b></span></div></div>';
 $("detailModal").classList.remove("hidden");document.body.style.overflow="hidden";
 $("watchNowButton").addEventListener("click",()=>openCinemaPlayer(mediaSource,d.title||"Movie"));
 $("detailSave").addEventListener("click",()=>{toggleSave(d);$("detailSave").textContent=savedIds().has(String(d.id))?"♥ Saved to my list":"♡ Add to my list"});
}
async function showDetails(id){
 const movie=findMovie(id);if(!movie)return;
 addRecent(movie);
 $("detailContent").innerHTML='<div class="detail-loading"><div class="loading-spinner"></div><p>Loading movie details…</p></div>';
 $("detailModal").classList.remove("hidden");document.body.style.overflow="hidden";
 if(!state.token){renderDetails(movie,movie);return}
 try{
  const details=await api("/movie/"+encodeURIComponent(id)+"?language=en-US&append_to_response=credits,recommendations,similar");
  cache.set(String(id),details);renderDetails(movie,details);
 }catch(e){renderDetails(movie,movie);toast("Extra details could not load. Check your connection.")}
}
function changeView(view){
 state.view=view;state.request++;state.loading=false;state.page=1;state.search="";state.genre="";state.language="";state.year="";state.rating="";state.provider="";state.availability="";$("providerFilter").value="";$("availabilityFilter").value="";
 $("searchInput").value="";$("genreFilter").value="";$("languageFilter").value="";$("yearFilter").value="";$("ratingFilter").value="";
 if(view==="india"){state.region="IN";$("regionFilter").value="IN";loadProviders()}
 document.querySelector(".main-nav")?.classList.remove("open");
 if(view==="watchlist")loadWatchlist();else loadMovies(false);
 if(view==="home")loadHomeShelves();
 updateNav();
}
function pickGenre(id){
 state.view="home";state.page=1;state.search="";state.genre=String(id);state.language="";state.year="";state.rating="";
 $("searchInput").value="";$("genreFilter").value=String(id);$("languageFilter").value="";$("yearFilter").value="";$("ratingFilter").value="";
 loadMovies(false);updateNav();$("catalog").scrollIntoView({behavior:"smooth"});
}
function setLanguage(lang){
 state.view="home";state.page=1;state.search="";state.language=lang;state.genre="";state.year="";state.rating="";
 $("searchInput").value="";$("languageFilter").value=lang;$("genreFilter").value="";$("yearFilter").value="";$("ratingFilter").value="";
 loadMovies(false);updateNav();$("catalog").scrollIntoView({behavior:"smooth"});
}
function surprise(){
 const list=localFilters(state.view==="watchlist"?getSaved():state.movies);
 if(!list.length){toast("No movies to pick from yet.");return}
 showDetails(list[Math.floor(Math.random()*list.length)].id);
}
let searchTimer;
$("searchInput").addEventListener("input",e=>{
 state.search=e.target.value.trim();state.searchingSuggestions=!!state.search;renderSearchSuggestions();clearTimeout(searchTimer);
 searchTimer=setTimeout(()=>{state.page=1;if(state.token)loadMovies(false);else render();if(!state.search)loadHomeShelves()},state.token?420:80);
});
$("searchInput").addEventListener("focus",renderSearchSuggestions);
$("searchInput").addEventListener("keydown",e=>{
 if(e.key==="Enter"){clearTimeout(searchTimer);state.page=1;state.searchingSuggestions=!!state.search;if(state.token)loadMovies(false);else render()}
 if(e.key==="Escape"){$("searchSuggestions").classList.add("hidden");e.target.setAttribute("aria-expanded","false");e.target.blur()}
});
$("filterToggle").addEventListener("click",()=>$("filterPanel").classList.toggle("open"));
$("genreFilter").addEventListener("change",e=>{state.genre=e.target.value;state.page=1;loadMovies(false)});
$("languageFilter").addEventListener("change",e=>{state.language=e.target.value;state.page=1;updateNav();loadMovies(false)});
$("yearFilter").addEventListener("change",e=>{state.year=e.target.value;state.page=1;loadMovies(false)});
$("ratingFilter").addEventListener("change",e=>{state.rating=e.target.value;state.page=1;loadMovies(false)});
$("regionFilter").addEventListener("change",e=>{state.region=e.target.value;state.provider="";$("providerFilter").value="";state.page=1;loadProviders();loadMovies(false)});
$("providerFilter").addEventListener("change",e=>{state.provider=e.target.value;state.page=1;loadMovies(false)});
$("availabilityFilter").addEventListener("change",e=>{state.availability=e.target.value;state.page=1;loadMovies(false)});
$("sortFilter").addEventListener("change",e=>{state.sort=e.target.value;state.page=1;loadMovies(false)});
$("clearFilters").addEventListener("click",()=>{
 state.genre="";state.language="";state.year="";state.rating="";state.provider="";state.availability="";state.sort="popularity.desc";state.region="IN";
 ["genreFilter","languageFilter","yearFilter","ratingFilter","providerFilter","availabilityFilter"].forEach(id=>$(id).value="");
 $("sortFilter").value=state.sort;$("regionFilter").value="IN";loadProviders();updateNav();loadMovies(false);
});
$("resetSearch").addEventListener("click",()=>{
 $("searchInput").value="";state.search="";state.genre="";state.language="";state.year="";state.rating="";
 ["genreFilter","languageFilter","yearFilter","ratingFilter"].forEach(id=>$(id).value="");loadMovies(false);
});
$("loadMore").addEventListener("click",()=>{if(!state.loading){state.page++;loadMovies(true)}});
$("heroExplore").addEventListener("click",()=>$("catalog").scrollIntoView({behavior:"smooth"}));
$("heroInfo").addEventListener("click",()=>toast("Discover movies, save favourites and find official watch options."));
$("surpriseButton").addEventListener("click",surprise);
$("clearRecent").addEventListener("click",()=>{localStorage.removeItem("jmb_recent_movies");renderShelfRow("shelfRecent",[],"Movies you open will appear here.");toast("Recently viewed history cleared")});
$("openSettings").addEventListener("click",openSettings);$("bannerConnect").addEventListener("click",openSettings);$("saveToken").addEventListener("click",saveToken);
$("removeToken").addEventListener("click",()=>{
 state.token="";state.request++;state.loading=false;localStorage.removeItem("jmb_tmdb_token");state.view="home";state.search="";$("searchInput").value="";
 state.movies=DEMO.slice();state.source="demo";closeModal("settingsModal");setHero(DEMO[1]);render();toast("Starter collection enabled");
});
$("mobileMenu").addEventListener("click",()=>document.querySelector(".main-nav")?.classList.toggle("open"));
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>changeView(b.dataset.view)));
document.querySelectorAll("[data-language]").forEach(b=>b.addEventListener("click",()=>setLanguage(b.dataset.language)));
document.body.addEventListener("click",e=>{const genre=e.target.closest("[data-genre-pick]");if(genre)pickGenre(genre.dataset.genrePick)});
document.body.addEventListener("click",e=>{
 const save=e.target.closest("[data-save]");
 if(save){e.stopPropagation();toggleSave(findMovie(save.dataset.save));return}
 const suggestion=e.target.closest("[data-suggestion]");
 if(suggestion){$("searchSuggestions").classList.add("hidden");$("searchInput").setAttribute("aria-expanded","false");showDetails(suggestion.dataset.suggestion);return}
 const shelfView=e.target.closest("[data-shelf-view]");
 if(shelfView){changeView(shelfView.dataset.shelfView);$("catalog").scrollIntoView({behavior:"smooth"});return}
 if(e.target.closest("[data-connect-db]")){openSettings();return}
 const card=e.target.closest("[data-open]");if(card){showDetails(card.dataset.open);return}
 const close=e.target.closest("[data-close]");if(close)closeModal(close.dataset.close);
});
document.addEventListener("click",e=>{if(!e.target.closest(".search-area")){$("searchSuggestions").classList.add("hidden");$("searchInput").setAttribute("aria-expanded","false")}});
document.body.addEventListener("keydown",e=>{
 if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-open]")){e.preventDefault();showDetails(e.target.dataset.open)}
});
document.querySelectorAll(".modal-backdrop").forEach(bg=>bg.addEventListener("click",e=>{if(e.target===bg)closeModal(bg.id)}));
$("closePlayer").addEventListener("click",closeCinemaPlayer);
$("playerModal").addEventListener("click",e=>{if(e.target===$("playerModal"))closeCinemaPlayer()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("playerModal").classList.contains("hidden"))closeCinemaPlayer()});
window.addEventListener("offline",()=>toast("You are offline. Saved movies are still available."));
window.addEventListener("online",()=>toast("Connection restored. You are back online."));
document.addEventListener("keydown",e=>{
 if(e.key==="Escape"){closeCinemaPlayer();closeModal("detailModal");closeModal("settingsModal")}
 if(e.key==="/"&&!/input|textarea/i.test(document.activeElement.tagName)){e.preventDefault();$("searchInput").focus()}
});

let deferredInstallPrompt=null;
const installButton=$("installApp");
window.addEventListener("beforeinstallprompt",event=>{
 event.preventDefault();deferredInstallPrompt=event;installButton.classList.remove("hidden");
});
installButton.addEventListener("click",async()=>{
 if(!deferredInstallPrompt){toast("Use your browser menu to add JMB Cinemas to your home screen.");return}
 deferredInstallPrompt.prompt();
 const result=await deferredInstallPrompt.userChoice;
 deferredInstallPrompt=null;installButton.classList.add("hidden");
 if(result&&result.outcome==="accepted")toast("JMB Cinemas installation started.");
});
window.addEventListener("appinstalled",()=>{installButton.classList.add("hidden");toast("JMB Cinemas is installed on this device.")});
if("serviceWorker" in navigator){
 window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js",{scope:"./"}).catch(()=>{}));
}

function startSecurityBoot(){
 const overlay=$("securityBoot");if(!overlay)return;
 const reduceMotion=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const steps=[["Checking site connection…",28],["Preparing cinema assets…",66],["Everything is ready",100]];
 let index=0;
 const tick=()=>{
  const [message,value]=steps[index];
  $("bootStatus").textContent=message;
  $("bootProgress").style.width=value+"%";
  ["bootStepOne","bootStepTwo","bootStepThree"].forEach((id,i)=>$(id).classList.toggle("active",i<=index));
  index++;
  if(index<steps.length)setTimeout(tick,reduceMotion?80:430);
  else setTimeout(()=>{overlay.classList.add("is-done");setTimeout(()=>overlay.remove(),reduceMotion?80:520)},reduceMotion?100:360);
 };
 tick();
}
window.addEventListener("error",()=>toast("Something went wrong loading part of the page. Please refresh."));
window.addEventListener("unhandledrejection",()=>toast("A request could not be completed. Please try again."));
startSecurityBoot();
$("year").textContent=new Date().getFullYear();
populateGenres();populateYears();updateCount();setHero(DEMO[1]);render();loadHomeShelves();
if(state.token){$("databaseBanner").classList.add("hidden");loadGenres().then(()=>loadMovies(false));loadProviders()}
})();