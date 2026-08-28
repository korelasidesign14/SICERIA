let currentProgram = null;
let currentBulan = new Date().getMonth() + 1;

async function init() {
  await requireLogin();

  const bulanSel = document.getElementById("bulan-pick");
  BULAN.forEach((b, i) => {
    const opt = document.createElement("option");
    opt.value = i + 1;
    opt.textContent = b;
    if (i + 1 === currentBulan) opt.selected = true;
    bulanSel.appendChild(opt);
  });
  bulanSel.addEventListener("change", () => {
    currentBulan = parseInt(bulanSel.value, 10);
    if (currentProgram) renderForm(currentProgram);
  });

  const grid = document.getElementById("program-grid");
  Object.entries(PROGRAMS).forEach(([key, prog]) => {
    const el = document.createElement("div");
    el.className = "program-pick";
    el.style.setProperty("--pcolor", prog.warna);
    el.dataset.key = key;
    el.innerHTML = `<div class="name">${prog.label}</div><div class="n">${prog.indikator.length} indikator</div>`;
    el.addEventListener("click", () => {
      document.querySelectorAll(".program-pick").forEach(p => p.classList.remove("active"));
      el.classList.add("active");
      renderForm(key);
    });
    grid.appendChild(el);
  });
}

async function renderForm(progKey) {
  currentProgram = progKey;
  const prog = PROGRAMS[progKey];
  document.getElementById("form-area").style.display = "block";
  document.getElementById("form-title").textContent = `${prog.label} — ${BULAN[currentBulan - 1]} 2026`;

  const { data: existing } = await supabaseClient
    .from("capaian")
    .select("*")
    .eq("program", progKey)
    .eq("bulan", currentBulan)
    .eq("tahun", TAHUN_AKTIF);

  const list = document.getElementById("indikator-list");
  list.innerHTML = "";

  prog.indikator.forEach(ind => {
    const row = existing?.find(r => r.indikator === ind.key);
    const wrap = document.createElement("div");
    wrap.className = "indikator-row";

    const denomField = ind.tipe === "persentase"
      ? `<div><label>Denominator (sasaran)</label><input type="number" min="0" id="denom-${ind.key}" value="${row?.denominator ?? ""}" /></div>`
      : `<div></div>`;

    wrap.innerHTML = `
      <div class="lbl">${ind.label}<br><span style="font-family:var(--mono);font-size:10.5px;color:var(--ink-soft)">${ind.tipe === "persentase" ? "% capaian" : "jumlah kasus"}</span></div>
      <div><label>Numerator (dilayani)</label><input type="number" min="0" id="num-${ind.key}" value="${row?.numerator ?? ""}" /></div>
      ${denomField}
      <div class="hasil" id="hasil-${ind.key}">${row ? formatHasil(ind, row.numerator, row.denominator) : "—"}</div>
    `;
    list.appendChild(wrap);

    const numInput = wrap.querySelector(`#num-${ind.key}`);
    const denomInput = wrap.querySelector(`#denom-${ind.key}`);
    const update = () => {
      const n = parseFloat(numInput.value) || 0;
      const d = denomInput ? (parseFloat(denomInput.value) || 0) : 0;
      document.getElementById(`hasil-${ind.key}`).textContent = formatHasil(ind, n, d);
    };
    numInput.addEventListener("input", update);
    if (denomInput) denomInput.addEventListener("input", update);
  });
}

function formatHasil(ind, n, d) {
  if (ind.tipe === "jumlah") return `${n || 0}`;
  if (!d) return "—";
  return `${((n / d) * 100).toFixed(1)}%`;
}

document.addEventListener("DOMContentLoaded", () => {
  init();
  document.getElementById("btn-save").addEventListener("click", saveData);
});

async function saveData() {
  if (!currentProgram) return;
  const prog = PROGRAMS[currentProgram];
  const session = await getSession();
  const statusEl = document.getElementById("status-msg");
  statusEl.textContent = "Menyimpan…";

  const rows = prog.indikator.map(ind => {
    const n = parseFloat(document.getElementById(`num-${ind.key}`).value) || 0;
    const dInput = document.getElementById(`denom-${ind.key}`);
    const d = dInput ? (parseFloat(dInput.value) || 0) : null;
    return {
      program: currentProgram,
      indikator: ind.key,
      bulan: currentBulan,
      tahun: TAHUN_AKTIF,
      numerator: n,
      denominator: d,
      petugas_id: session.user.id,
      updated_at: new Date().toISOString()
    };
  });

  const { error } = await supabaseClient
    .from("capaian")
    .upsert(rows, { onConflict: "program,indikator,bulan,tahun" });

  statusEl.textContent = error ? `Gagal: ${error.message}` : "Tersimpan ✓";
  if (!error) setTimeout(() => (statusEl.textContent = ""), 2500);
}
