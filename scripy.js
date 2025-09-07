const form = document.getElementById("searchForm");
const query = document.getElementById("query");
const engine = document.getElementById("engine");
const resultsContainer = document.getElementById("results");
const tabs = document.querySelectorAll(".tab");

let activeType = 'all';

// ===== Manejo de pestañas =====
tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        tabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        activeType = tab.dataset.type;
        showSimulatedResults(query.value);
    });
});

// ===== Mostrar resultados simulados =====
function showSimulatedResults(search){
    resultsContainer.innerHTML = '';
    if(!search) return;
    for(let i=1; i<=5; i++){
        const div = document.createElement("div");
        div.classList.add("result-item");
        div.innerHTML = `<a href="#">${search} - Resultado ${i} (${activeType})</a>
                         <p>Descripción simulada del resultado ${i} para "${search}" en la categoría ${activeType}.</p>`;
        resultsContainer.appendChild(div);
    }
}

// ===== Enviar búsqueda al motor seleccionado =====
form.addEventListener("submit", function(e){
    e.preventDefault();
    const searchTerm = query.value.trim();
    if(!searchTerm) return;

    let searchUrl = engine.value;

    if(searchUrl.includes("mercadolibre")) {
        searchUrl += encodeURIComponent(searchTerm);
    } else if(searchUrl.includes("wikipedia")) {
        searchUrl += encodeURIComponent(searchTerm.replace(/ /g, "_"));
    } else {
        searchUrl += encodeURIComponent(searchTerm);
    }

    window.open(searchUrl, "_blank");
    showSimulatedResults(searchTerm);
});
