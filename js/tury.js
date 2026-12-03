// Inicializace DataTable s deníkem túr (data v tury-data.js) a modal s detailem túry
const BADGE = { "Lehká": "success", "Střední": "warning", "Náročná": "danger" };

const stars = n => '<span class="text-warning" title="' + n + ' z 5">' +
  '<i class="bi bi-star-fill"></i>'.repeat(n) + '<i class="bi bi-star"></i>'.repeat(5 - n) + "</span>";

const czDate = iso => { const [y, m, d] = iso.split("-"); return `${+d}. ${+m}. ${y}`; };

$(function () {
  const table = new DataTable("#turyTable", {
    data: TURY.map((t, i) => ({ i, datum: t[0], trasa: t[1], pohori: t[2], km: t[4], prevyseni: t[5], narocnost: t[6], hodnoceni: t[7] })),
    columns: [
      { data: "datum", className: "text-nowrap", render: (d, type) => type === "display" ? czDate(d) : d },
      { data: "trasa", render: (d, type) => type === "display" ? `<strong>${d}</strong>` : d },
      { data: "pohori" },
      { data: "km", className: "text-end", render: (d, type) => type === "display" ? d.toLocaleString("cs-CZ", { minimumFractionDigits: 1 }) : d },
      { data: "prevyseni", className: "text-end", render: (d, type) => type === "display" ? d.toLocaleString("cs-CZ") : d },
      { data: "narocnost", render: (d, type) => type === "display" ? `<span class="badge text-bg-${BADGE[d]}">${d}</span>` : d },
      { data: "hodnoceni", render: (d, type) => type === "display" ? stars(d) : d },
      { data: "i", orderable: false, searchable: false,
        render: i => `<button type="button" class="btn btn-sm btn-outline-primary" data-bs-toggle="modal" data-bs-target="#turaModal" data-index="${i}"><i class="bi bi-eye"></i> Detail</button>` },
    ],
    order: [[0, "desc"]],
    pageLength: 10,
    lengthMenu: [5, 10, 25, 50, 100],
    language: { url: "https://cdn.datatables.net/plug-ins/2.1.8/i18n/cs.json" },
  });

  // Modal se plní podle indexu túry z tlačítka v řádku
  document.getElementById("turaModal").addEventListener("show.bs.modal", e => {
    const t = TURY[e.relatedTarget.dataset.index];
    document.getElementById("turaModalLabel").innerHTML = `<i class="bi bi-signpost-split"></i> ${t[1]}`;
    document.getElementById("turaModalBody").innerHTML = `
      <ul class="list-group list-group-flush mb-3">
        <li class="list-group-item"><i class="bi bi-calendar3"></i> <strong>Datum:</strong> ${czDate(t[0])}</li>
        <li class="list-group-item"><i class="bi bi-map"></i> <strong>Pohoří:</strong> ${t[2]}</li>
        <li class="list-group-item"><i class="bi bi-geo-alt"></i> <strong>Výchozí bod:</strong> ${t[3]}</li>
        <li class="list-group-item"><i class="bi bi-rulers"></i> <strong>Délka:</strong> ${t[4].toLocaleString("cs-CZ")} km</li>
        <li class="list-group-item"><i class="bi bi-graph-up-arrow"></i> <strong>Převýšení:</strong> ${t[5].toLocaleString("cs-CZ")} m</li>
        <li class="list-group-item"><i class="bi bi-speedometer2"></i> <strong>Náročnost:</strong> <span class="badge text-bg-${BADGE[t[6]]}">${t[6]}</span></li>
        <li class="list-group-item"><i class="bi bi-star"></i> <strong>Hodnocení:</strong> ${stars(t[7])}</li>
      </ul>
      <div class="alert alert-light border mb-0"><i class="bi bi-chat-quote"></i> ${t[8]}</div>`;
  });
});
