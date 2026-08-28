async function init() {
  await requireLogin();

  const { data, error } = await supabaseClient
    .from("capaian")
    .select("*")
    .eq("tahun", TAHUN_AKTIF);

  if (error) {
    document.getElementById("chart-container").innerHTML =
      `<div class="empty-note">Gagal memuat data: ${error.message}</div>`;
    return;
  }

  renderKPI(data || []);
  renderCharts(data || []);
}

function renderKPI(data) {
  const strip = document.getElementById("kpi-strip");
  strip.innerHTML = "";

  Object.entries(PROGRAMS).forEach(([key, prog]) => {
    // KPI = latest month with data, for the first "persentase" indicator
    const pctInd = prog.indikator.find(i => i.tipe === "persentase") || prog.indikator[0];
    const rows = data
      .filter(r => r.program === key && r.indikator === pctInd.key)
      .sort((a, b) => b.bulan - a.bulan);
    const latest = rows[0];

    const value = latest
      ? (pctInd.tipe === "persentase"
          ? (latest.denominator ? `${((latest.numerator / latest.denominator) * 100).toFixed(1)}%` : "—")
          : `${latest.numerator}`)
      : "—";

    const sub = latest ? `${BULAN[latest.bulan - 1]} 2026 · ${pctInd.label}` : "Belum ada data";

    const el = document.createElement("div");
    el.className = "kpi";
    el.style.setProperty("--pcolor", prog.warna);
    el.innerHTML = `
      <div class="label">${prog.label}</div>
      <div class="value">${value}</div>
      <div class="sub">${sub}</div>
    `;
    strip.appendChild(el);
  });
}

function renderCharts(data) {
  const container = document.getElementById("chart-container");
  container.innerHTML = "";

  if (!data.length) {
    container.innerHTML = `<div class="empty-note">Belum ada data untuk tahun 2026. Mulai isi lewat menu Input Data.</div>`;
    return;
  }

  Object.entries(PROGRAMS).forEach(([key, prog]) => {
    const block = document.createElement("div");
    block.className = "chart-block";
    block.innerHTML = `
      <h3>${prog.label}</h3>
      <div class="meta">Tren bulanan · Tahun 2026</div>
      <canvas id="chart-${key}"></canvas>
    `;
    container.appendChild(block);

    const ctx = document.getElementById(`chart-${key}`).getContext("2d");
    const datasets = prog.indikator.map((ind, i) => {
      const values = [];
      for (let b = 1; b <= 12; b++) {
        const row = data.find(r => r.program === key && r.indikator === ind.key && r.bulan === b);
        if (!row) { values.push(null); continue; }
        values.push(ind.tipe === "persentase"
          ? (row.denominator ? +(row.numerator / row.denominator * 100).toFixed(1) : null)
          : row.numerator);
      }
      return {
        label: ind.label,
        data: values,
        borderColor: shade(prog.warna, i),
        backgroundColor: shade(prog.warna, i),
        spanGaps: true,
        tension: 0.25
      };
    });

    new Chart(ctx, {
      type: "line",
      data: { labels: BULAN.map(b => b.slice(0, 3)), datasets },
      options: {
        responsive: true,
        interaction: { mode: "index", intersect: false },
        scales: { y: { beginAtZero: true } },
        plugins: { legend: { position: "bottom", labels: { boxWidth: 10, font: { size: 11 } } } }
      }
    });
  });
}

function shade(hex, i) {
  if (i === 0) return hex;
  // simple lighten for secondary indicator lines
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, ((n >> 16) & 255) + i * 40);
  const g = Math.min(255, ((n >> 8) & 255) + i * 40);
  const b = Math.min(255, (n & 255) + i * 40);
  return `rgb(${r},${g},${b})`;
}

document.addEventListener("DOMContentLoaded", init);
