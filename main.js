document.addEventListener("DOMContentLoaded", () => {
  const listEl = document.getElementById("project-list");
  PROJECTS.forEach((p) => {
    const li = document.createElement("li");
    const noText = "No." + String(p.no).padStart(2, "0");
    if (!p.name) {
      li.className = "project-item is-empty";
      li.innerHTML = `<div class="project-header"><span class="project-no">${noText}</span><span class="project-name">空き枠</span></div><p class="empty-note">次の「あったらいいのに」を募集中。</p>`;
    } else {
      li.className = "project-item";
      let metricsHtml = "";
      if (SHOW_METRICS && p.metrics) {
        const m = p.metrics;
        metricsHtml = `<div class="metrics"><span>総合順位 <strong>${p.rank ?? "—"}位</strong></span><span>応援 <strong>${m.support ?? "—"}</strong></span><span>ユーザー <strong>${m.users ?? "—"}</strong></span><span>使われ方 <strong>${m.usage ?? "—"}</strong></span></div>`;
      }
      const badgeHtml = (SHOW_METRICS && p.isCandidate) ? `<span class="badge-candidate">入れ替え候補</span>` : "";
      li.innerHTML = `<div class="project-header"><span class="project-no">${noText}</span><span class="project-name">${p.name}</span>${badgeHtml}</div><p class="project-desc">${p.description}</p><a class="project-link" href="${p.url}" target="_blank" rel="noopener noreferrer">開く →</a>${metricsHtml}`;
    }
    listEl.appendChild(li);
  });
});
