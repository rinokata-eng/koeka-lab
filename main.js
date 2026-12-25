document.addEventListener("DOMContentLoaded", () => {
  const listEl = document.getElementById("project-list");
  PROJECTS.forEach((p) => {
    const li = document.createElement("li");
    if (!p.name) {
      li.className = "project-card is-empty";
      li.innerHTML = `
        <span class="rank-badge is-empty-badge" aria-hidden="true">${p.no}</span>
        <div class="card-body">
          <div class="card-head">
            <span class="empty-mark" aria-hidden="true">？</span>
            <span class="project-name">空き枠</span>
          </div>
          <p class="empty-note">次の「あったらいいのに」を募集中。</p>
        </div>`;
    } else {
      li.className = "project-card";
      li.style.setProperty("--card-color", p.color);
      li.style.setProperty("--card-soft", p.colorSoft);
      let metricsHtml = "";
      if (SHOW_METRICS && p.metrics) {
        const m = p.metrics;
        metricsHtml = `<div class="metrics"><span>総合順位 <strong>${p.rank ?? "—"}位</strong></span><span>応援 <strong>${m.support ?? "—"}</strong></span><span>ユーザー <strong>${m.users ?? "—"}</strong></span><span>使われ方 <strong>${m.usage ?? "—"}</strong></span></div>`;
      }
      const badgeHtml = (SHOW_METRICS && p.isCandidate)
        ? `<span class="badge-candidate">入れ替え候補</span>` : "";
      li.innerHTML = `
        <span class="rank-badge" aria-label="${p.no}位">${p.no}</span>
        <a class="card-shot" href="${p.url}" target="_blank" rel="noopener noreferrer">
          <img src="${p.screenshot}" alt="${p.screenshotAlt}" loading="lazy">
        </a>
        <div class="card-body">
          <div class="card-head">
            <img class="project-icon" src="${p.icon}" alt="${p.iconAlt}">
            <span class="project-name">${p.name}</span>
            ${badgeHtml}
          </div>
          <p class="project-desc">${p.description}</p>
          <a class="project-link" href="${p.url}" target="_blank" rel="noopener noreferrer">サイトを開く →</a>
          <div class="sns-links">
            ${p.instagram ? `<a href="${p.instagram}" target="_blank" rel="noopener noreferrer">Instagram</a>` : ""}
            ${p.threads ? `<a href="${p.threads}" target="_blank" rel="noopener noreferrer">Threads</a>` : ""}
          </div>
          ${metricsHtml}
        </div>`;
    }
    listEl.appendChild(li);
  });
});
