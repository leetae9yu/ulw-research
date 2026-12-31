
(() => {
  "use strict";

  for (const list of document.querySelectorAll("[data-records]")) {
    const records = Array.from(list.querySelectorAll(".rec"));
    const facts = records.map((rec) => Array.from(rec.querySelectorAll("summary span"), (s) => s.textContent));
    const bar = document.createElement("div");
    bar.className = "recs__bar";

    const query = document.createElement("input");
    query.type = "search";
    query.placeholder = "이름, 과제, 한계로 찾기";
    query.setAttribute("aria-label", "벤치마크 찾기");
    bar.append(query);

    const addSelect = (label, values) => {
      const select = document.createElement("select");
      select.setAttribute("aria-label", label);
      select.append(new Option(label, ""), ...values.map((v) => new Option(v, v)));
      bar.append(select);
      return select;
    };
    const years = [...new Set(facts.map((f) => f[0]))].sort().reverse();
    const countries = ["한국", "중국", "미국", "유럽", "그 밖"];
    const countryOf = (text) => {
      const hits = countries.slice(0, 3).filter((c) => text.includes(c));
      if (/유럽|EU|독일|프랑스|스위스|영국|노르웨이/.test(text)) hits.push("유럽");
      return hits.length ? hits : ["그 밖"];
    };
    const year = addSelect("모든 연도", years);
    const country = addSelect("모든 나라", countries);

    const count = document.createElement("p");
    count.className = "recs__count";
    count.setAttribute("role", "status");
    list.before(bar, count);

    const apply = () => {
      const words = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      let shown = 0;
      records.forEach((rec, i) => {
        const text = rec.textContent.toLowerCase();
        const match = words.every((w) => text.includes(w))
          && (!year.value || facts[i][0] === year.value)
          && (!country.value || countryOf(facts[i][1]).includes(country.value));
        rec.hidden = !match;
        if (match) shown += 1;
      });
      count.textContent = `${records.length}개 가운데 ${shown}개`;
    };
    for (const control of [query, year, country]) control.addEventListener("input", apply);
    apply();
  }

  const detail = document.querySelector(".gap-detail");
  if (detail) {
    const buttons = document.querySelectorAll("button[data-state]");
    for (const button of buttons) {
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", () => {
        for (const other of buttons) other.setAttribute("aria-pressed", String(other === button));
        const { ability, method, state, studies } = button.dataset;
        const title = document.createElement("b");
        title.textContent = `${ability} × ${method}: ${state}`;
        const text = document.createElement("p");
        text.textContent = studies || (state === "맞지 않음"
          ? "이 능력을 이 방법으로 재는 것은 어울리지 않습니다."
          : "부록의 검색식으로 찾지 못했습니다.");
        detail.replaceChildren(title, text);
        button.closest(".gap-row").after(detail);
      });
    }
  }
})();
