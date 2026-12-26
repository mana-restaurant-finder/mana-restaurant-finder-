const translations = {
  en: {
    about:"About", eyebrow:"GOOD FOOD IS CLOSER THAN YOU THINK", headline:'Find your next<br><em>favourite place.</em>',
    subhead:"Discover restaurants, cafes and local food spots near you or across Krishna district.",
    searchPlaceholder:"Search restaurant, cuisine or place...", search:"Search", wholeDistrict:"All Krishna district", nearMe:"Near me",
    discoverEyebrow:"EXPLORE YOUR AREA", discoverTitle:"Places to discover", allPlaces:"All places", restaurants:"Restaurants", cafes:"Cafes",
    fastFood:"Fast food", saved:"Saved ♥", mapTitle:"Explore map", howEyebrow:"MADE FOR OUR MANA PLACES",
    howTitle:"Local discovery, made simple.", feature1Title:"Search nearby", feature1Text:"Find mapped food places around your current location.",
    feature2Title:"Explore Krishna", feature2Text:"Discover places across Krishna district, Andhra Pradesh.",
    feature3Title:"Save favourites", feature3Text:"Keep a shortlist on this device for your next food trip.",
    dataNote:"Place information comes from OpenStreetMap contributors. Listings may be incomplete or out of date. Confirm details with the business before travelling.",
    footer:"Made with ♥ for Krishna district", places:"places", noResults:"No places found for this search.", searchError:"Search could not be completed.",
    loading:"Finding food places...", locationDenied:"Location access was not granted. You can still explore all Krishna district.",
    locationUnsupported:"This browser does not support location. You can still explore Krishna district.",
    unnamed:"Unnamed food place", addressMissing:"Address not listed", directions:"Directions", website:"Website",
    phone:"Call", noFavorites:"No saved places yet. Tap the heart on a place to save it.", explorePrompt:"Search Krishna district or use “Near me” to find food places around your location.",
    ready:"Ready to explore?", explore:"Explore Krishna district", noPhone:"Phone number not listed", copied:"Link copied",
    allData:"Showing", osm:"Map data © OpenStreetMap contributors"
  },
  te: {
    about:"గురించి", eyebrow:"మంచి ఆహారం మీకు దగ్గరలోనే ఉంది", headline:'మీ తదుపరి<br><em>ఇష్టమైన ప్రదేశాన్ని కనుగొనండి.</em>',
    subhead:"మీ దగ్గరలో లేదా కృష్ణా జిల్లాలో రెస్టారెంట్లు, కేఫ్‌లు మరియు స్థానిక ఆహార ప్రదేశాలను కనుగొనండి.",
    searchPlaceholder:"రెస్టారెంట్, వంటకం లేదా ప్రదేశం వెతకండి...", search:"వెతకండి", wholeDistrict:"కృష్ణా జిల్లా మొత్తం", nearMe:"నా దగ్గర",
    discoverEyebrow:"మీ ప్రాంతాన్ని అన్వేషించండి", discoverTitle:"చూడదగిన ప్రదేశాలు", allPlaces:"అన్ని ప్రదేశాలు", restaurants:"రెస్టారెంట్లు", cafes:"కేఫ్‌లు",
    fastFood:"ఫాస్ట్ ఫుడ్", saved:"సేవ్ చేసినవి ♥", mapTitle:"మ్యాప్ చూడండి", howEyebrow:"మన ప్రాంతాల కోసం",
    howTitle:"స్థానిక ప్రదేశాలను సులభంగా కనుగొనండి.", feature1Title:"దగ్గరలో వెతకండి", feature1Text:"మీ ప్రస్తుత స్థానానికి సమీపంలోని ఆహార ప్రదేశాలను కనుగొనండి.",
    feature2Title:"కృష్ణా జిల్లాను చూడండి", feature2Text:"ఆంధ్రప్రదేశ్‌లోని కృష్ణా జిల్లా అంతటా ప్రదేశాలను కనుగొనండి.",
    feature3Title:"ఇష్టమైనవి సేవ్ చేయండి", feature3Text:"తర్వాత చూడటానికి ఈ పరికరంలో ప్రదేశాలను సేవ్ చేయండి.",
    dataNote:"ప్రదేశాల సమాచారం OpenStreetMap సహకారుల నుండి వస్తుంది. వివరాలు అసంపూర్ణంగా లేదా పాతవిగా ఉండవచ్చు. వెళ్లే ముందు వ్యాపార సంస్థతో నిర్ధారించుకోండి.",
    footer:"కృష్ణా జిల్లా కోసం ప్రేమతో రూపొందించబడింది", places:"ప్రదేశాలు", noResults:"ఈ వెతుకులాటకు ప్రదేశాలు కనబడలేదు.", searchError:"వెతకడం పూర్తి కాలేదు.",
    loading:"ఆహార ప్రదేశాలను వెతుకుతున్నాం...", locationDenied:"స్థాన అనుమతి లభించలేదు. అయినా కృష్ణా జిల్లాను చూడవచ్చు.",
    locationUnsupported:"ఈ బ్రౌజర్‌లో స్థాన సదుపాయం లేదు. అయినా కృష్ణా జిల్లాను చూడవచ్చు.",
    unnamed:"పేరు లేని ఆహార ప్రదేశం", addressMissing:"చిరునామా ఇవ్వలేదు", directions:"దారి చూపించు", website:"వెబ్‌సైట్",
    phone:"ఫోన్ చేయండి", noFavorites:"ఇంకా సేవ్ చేసిన ప్రదేశాలు లేవు. సేవ్ చేయడానికి హార్ట్ గుర్తును నొక్కండి.", explorePrompt:"కృష్ణా జిల్లాలో వెతకండి లేదా మీ దగ్గరలోని ప్రదేశాల కోసం “నా దగ్గర” ఎంచుకోండి.",
    ready:"అన్వేషించడానికి సిద్ధమా?", explore:"కృష్ణా జిల్లాను చూడండి", noPhone:"ఫోన్ నంబర్ ఇవ్వలేదు", copied:"లింక్ కాపీ అయింది",
    allData:"చూపిస్తున్నవి", osm:"మ్యాప్ సమాచారం © OpenStreetMap సహకారులు"
  }
};

let language = localStorage.getItem("mana-language") || "en";
let restaurants = [];
let activeFilter = "all";
let userLocation = null;
let markers = [];
const favorites = new Set(JSON.parse(localStorage.getItem("mana-favorites") || "[]"));
const $ = (id) => document.getElementById(id);
const map = L.map("map", { scrollWheelZoom: true }).setView([16.2, 81.15], 9);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);
const markerLayer = L.featureGroup().addTo(map);

function t(key) { return translations[language][key] || translations.en[key] || key; }
function setStatus(message) { $("statusText").textContent = message; }
function toast(message) {
  const el = $("toast"); el.textContent = message; el.classList.add("show");
  clearTimeout(toast.timer); toast.timer = setTimeout(() => el.classList.remove("show"), 2600);
}
function applyLanguage() {
  document.documentElement.lang = language === "te" ? "te" : "en";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const value = t(el.dataset.i18n);
    if (el.tagName === "INPUT") return;
    el.innerHTML = value;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => el.placeholder = t(el.dataset.i18nPlaceholder));
  $("languageBtn").textContent = language === "en" ? "తెలుగు" : "English";
  render();
}
$("languageBtn").addEventListener("click", () => {
  language = language === "en" ? "te" : "en";
  localStorage.setItem("mana-language", language); applyLanguage();
});
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[ch]));
}
function categoryLabel(category) {
  return ({restaurant: t("restaurants"), cafe:t("cafes"), fast_food:t("fastFood"), ice_cream:"Ice cream", food_court:"Food court"})[category] || category.replaceAll("_"," ");
}
function filteredPlaces() {
  let list = restaurants;
  if (activeFilter === "favorites") list = list.filter(p => favorites.has(p.id));
  else if (activeFilter !== "all") list = list.filter(p => p.category === activeFilter);
  return list;
}
function render() {
  const list = filteredPlaces();
  $("resultCount").textContent = `${list.length} ${t("places")}`;
  const root = $("restaurantList");
  if (!list.length) {
    const message = activeFilter === "favorites" ? t("noFavorites") : t("noResults");
    root.innerHTML = `<div class="empty-state"><span>🍽️</span><h3>${escapeHtml(message)}</h3></div>`;
  } else {
    root.innerHTML = list.map(p => `
      <article class="restaurant-card">
        <div>
          <h3 class="card-title">${escapeHtml(p.name)}</h3>
          <p class="card-sub">${escapeHtml(categoryLabel(p.category))}${p.cuisine ? " · " + escapeHtml(p.cuisine.replaceAll("; ", ", ")) : ""}</p>
          <p class="card-sub" style="margin-top:5px">📍 ${escapeHtml(p.address || t("addressMissing"))}</p>
          <div class="tag-row">
            ${p.openingHours ? `<span class="tag">🕒 ${escapeHtml(p.openingHours)}</span>` : ""}
            ${p.takeaway === "yes" ? `<span class="tag">Takeaway</span>` : ""}
            ${p.vegetarian === "yes" ? `<span class="tag">Vegetarian</span>` : ""}
          </div>
        </div>
        <div class="card-actions">
          <button class="icon-btn ${favorites.has(p.id) ? "saved" : ""}" data-fav="${escapeHtml(p.id)}" aria-label="Save ${escapeHtml(p.name)}">${favorites.has(p.id) ? "♥" : "♡"}</button>
          <a class="small-link" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lon}">${t("directions")} ↗</a>
          ${p.website ? `<a class="small-link" target="_blank" rel="noopener" href="${safeUrl(p.website)}">${t("website")} ↗</a>` : ""}
          ${p.phone ? `<a class="small-link" href="tel:${escapeHtml(p.phone)}">${t("phone")}</a>` : ""}
        </div>
      </article>`).join("");
  }
  root.querySelectorAll("[data-fav]").forEach(button => button.addEventListener("click", () => toggleFavorite(button.dataset.fav)));
  updateMarkers(list);
}
function safeUrl(url) {
  try { const parsed = new URL(url.startsWith("http") ? url : "https://" + url); return ["http:", "https:"].includes(parsed.protocol) ? parsed.href : "#"; }
  catch { return "#"; }
}
function toggleFavorite(id) {
  if (favorites.has(id)) favorites.delete(id); else favorites.add(id);
  localStorage.setItem("mana-favorites", JSON.stringify([...favorites])); render();
}
function updateMarkers(list) {
  markerLayer.clearLayers();
  list.forEach(p => {
    const marker = L.marker([p.lat, p.lon]).bindPopup(`<strong>${escapeHtml(p.name)}</strong><br>${escapeHtml(categoryLabel(p.category))}<br>${escapeHtml(p.address || "")}`);
    marker.addTo(markerLayer);
  });
  if (list.length) {
    const bounds = markerLayer.getBounds();
    if (bounds.isValid()) map.fitBounds(bounds.pad(0.12), { maxZoom: 14 });
  }
}
async function searchPlaces() {
  const scope = document.querySelector('input[name="scope"]:checked').value;
  const query = $("searchInput").value.trim();
  if (scope === "nearby" && !userLocation) {
    if (!navigator.geolocation) { setStatus(t("locationUnsupported")); return; }
    setStatus(t("loading"));
    navigator.geolocation.getCurrentPosition(
      position => {
        userLocation = { lat: position.coords.latitude, lon: position.coords.longitude };
        runSearch({ scope, query });
      },
      () => setStatus(t("locationDenied")),
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 300000 }
    );
    return;
  }
  runSearch({ scope, query });
}
async function runSearch({ scope, query }) {
  setStatus(t("loading"));
  $("searchBtn").disabled = true;
  try {
    const params = new URLSearchParams({ scope, q: query });
    if (scope === "nearby") {
      params.set("lat", userLocation.lat); params.set("lon", userLocation.lon);
      params.set("radius", $("radiusSelect").value);
    }
    const response = await fetch(`/api/restaurants?${params}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || t("searchError"));
    restaurants = data.restaurants || [];
    activeFilter = "all";
    document.querySelectorAll(".filter-chip").forEach(btn => btn.classList.toggle("active", btn.dataset.filter === "all"));
    render();
    setStatus(`${t("allData")} ${restaurants.length} ${t("places")} · ${t("osm")}`);
    if (!restaurants.length) toast(t("noResults"));
  } catch (error) {
    setStatus(error.message || t("searchError"));
    toast(error.message || t("searchError"));
  } finally {
    $("searchBtn").disabled = false;
  }
}
$("searchBtn").addEventListener("click", searchPlaces);
$("startSearchBtn").addEventListener("click", () => {
  document.querySelector('input[name="scope"][value="krishna"]').checked = true;
  searchPlaces();
});
$("searchInput").addEventListener("keydown", e => { if (e.key === "Enter") searchPlaces(); });
document.querySelectorAll('input[name="scope"]').forEach(radio => radio.addEventListener("change", () => {
  if (radio.value === "nearby" && radio.checked) setStatus("Nearby search needs location permission from your browser.");
}));
document.querySelectorAll(".filter-chip").forEach(button => button.addEventListener("click", () => {
  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter-chip").forEach(btn => btn.classList.toggle("active", btn === button));
  render();
}));
$("year").textContent = new Date().getFullYear();
applyLanguage();
