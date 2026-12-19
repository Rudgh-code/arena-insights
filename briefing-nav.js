// Daily Arena Insights 이전/이후 브리핑 이동 버튼
// 새 브리핑을 저장하면 아래 DATES 목록의 안내 주석 바로 위에 날짜를 한 줄 추가한다.
(function () {
  var DATES = [
    "2026-10-13",
    "2026-10-14",
    "2026-10-15",
    "2026-10-26",
    "2026-10-27",
    "2026-10-28",
    "2026-10-29",
    "2026-11-01",
    "2026-11-02",
    "2026-11-03",
    "2026-11-04",
    "2026-11-05",
    "2026-11-06",
    "2026-11-07",
    "2026-11-08",
    "2026-11-09",
    "2026-11-10",
    "2026-11-12",
    "2026-11-13",
    "2026-11-14",
    "2026-11-15",
    "2026-11-16",
    "2026-11-17",
    "2026-11-18",
    "2026-11-19",
    "2026-11-20",
    "2026-11-21",
    "2026-11-22",
    "2026-11-24",
    "2026-11-25",
    "2026-11-26",
    "2026-11-27",
    "2026-11-28",
    "2026-11-29",
    "2026-11-30",
    "2026-12-01",
    "2026-12-02",
    "2026-12-03",
    "2026-12-04",
    "2026-12-05",
    "2026-12-06",
    "2026-12-07",
    "2026-12-08",
    "2026-12-09",
    "2026-12-10",
    "2026-12-11",
    "2026-12-14",
    "2026-12-15",
    "2026-12-16",
    "2026-12-17",
    "2026-12-18",
    "2026-12-19",
    // NEW_DATE: 새 날짜는 이 줄 바로 위에 추가
  ];
  var SUFFIX = "_Daily Arena Insights.html";

  var fileName = decodeURIComponent(location.pathname.split("/").pop() || "");
  var found = fileName.match(/^(\d{4}-\d{2}-\d{2})_/);
  if (!found) return;
  var current = found[1];

  DATES.sort();
  var older = DATES.filter(function (d) { return d < current; });
  var newer = DATES.filter(function (d) { return d > current; });

  var style = document.createElement("style");
  style.textContent = [
    ".brief-nav{position:fixed;top:50%;transform:translateY(-50%);width:56px;padding:8px 0;text-align:center;font-size:12px;line-height:1.4;color:#1f4e79;text-decoration:none;border-radius:8px;z-index:10}",
    ".brief-nav svg{display:block;margin:0 auto 4px}",
    ".brief-nav polygon{fill:#fff;stroke:#1f4e79;stroke-width:3;stroke-linejoin:round}",
    "a.brief-nav:hover polygon,a.brief-nav:focus-visible polygon{fill:#1f4e79}",
    ".brief-nav.is-off{opacity:.25}",
    ".brief-nav.prev{left:max(8px, calc(50% - 448px))}",
    ".brief-nav.next{right:max(8px, calc(50% - 448px))}",
    "@media (max-width:880px){body{padding-bottom:96px !important}.brief-nav{top:auto;bottom:10px;transform:none;width:44px;padding:5px 0;font-size:11px;background:rgba(255,255,255,.94);box-shadow:0 1px 6px rgba(0,0,0,.2)}.brief-nav svg{width:24px;height:28px;margin-bottom:2px}}",
    "@media print{.brief-nav{display:none}}"
  ].join("\n");
  document.head.appendChild(style);

  function addButton(side, date, label, points) {
    var button = document.createElement(date ? "a" : "span");
    var short = date ? date.slice(5).replace("-", ".") : "없음";
    button.className = "brief-nav " + side + (date ? "" : " is-off");
    if (date) button.href = encodeURIComponent(date + SUFFIX);
    button.title = date ? label + " 브리핑 (" + date + ")" : label + " 브리핑 없음";
    button.setAttribute("aria-label", button.title);
    button.innerHTML = '<svg width="44" height="52" viewBox="0 0 44 52" aria-hidden="true"><polygon points="' + points + '"/></svg>' + short;
    document.body.appendChild(button);
  }

  addButton("prev", older[older.length - 1], "이전", "38,4 38,48 6,26");
  addButton("next", newer[0], "이후", "6,4 6,48 38,26");

  // ----- 전체 브리핑 검색 -----
  // 날짜별 검색 데이터는 search/YYYY-MM-DD.js 에 있고, 검색창을 처음 쓸 때 불러온다.
  var searchStyle = document.createElement("style");
  searchStyle.textContent = [
    ".brief-search{position:sticky;top:0;z-index:20;max-width:736px;margin:0 auto;padding:10px 28px;box-sizing:border-box;background:#fff;border-bottom:1px solid #e3e7ec}",
    ".brief-search-row{display:flex;gap:8px}",
    ".brief-search input{flex:1;min-width:0;box-sizing:border-box;padding:9px 14px;font:inherit;font-size:14px;color:#111;background:#fff;border:1px solid #1f4e79;border-radius:8px}",
    ".brief-latest{flex:none;display:flex;align-items:center;padding:0 12px;font-size:13px;font-weight:bold;white-space:nowrap;color:#fff;background:#1f4e79;border-radius:8px;text-decoration:none}",
    ".brief-latest:hover,.brief-latest:focus-visible{background:#14344f}",
    ".brief-results{position:absolute;top:100%;left:28px;right:28px;max-height:70vh;overflow-y:auto;background:#fff;border:1px solid #cfd8e3;border-radius:0 0 8px 8px;box-shadow:0 8px 24px rgba(0,0,0,.18)}",
    ".brief-count{padding:8px 14px;font-size:12px;color:#666;border-bottom:1px solid #eef1f5}",
    ".brief-results a{display:block;padding:10px 14px;text-decoration:none;color:#222;border-bottom:1px solid #eef1f5}",
    ".brief-results a:hover,.brief-results a:focus{background:#eef3f8}",
    ".brief-results .when{font-size:12px;color:#1f4e79;font-weight:bold}",
    ".brief-results .head{font-size:14px;font-weight:bold;line-height:1.5}",
    ".brief-results .snip{font-size:13px;color:#555;line-height:1.5}",
    ".brief-search mark,mark.brief-hit{background:#ffe58a;color:inherit;padding:0}",
    "h2,h3,mark.brief-hit{scroll-margin-top:72px}",
    "@media print{.brief-search{display:none}mark.brief-hit{background:none}}"
  ].join("\n");
  document.head.appendChild(searchStyle);

  var bar = document.createElement("div");
  bar.className = "brief-search";
  var input = document.createElement("input");
  input.type = "search";
  input.placeholder = "전체 브리핑 검색 (예: 돔구장, Live Nation)";
  input.autocomplete = "off";
  input.setAttribute("aria-label", "전체 브리핑 검색");
  var panel = document.createElement("div");
  panel.className = "brief-results";
  panel.hidden = true;
  var row = document.createElement("div");
  row.className = "brief-search-row";
  row.appendChild(input);
  // 지난 브리핑에서만 최신 브리핑으로 가는 버튼을 보인다.
  var latest = DATES[DATES.length - 1];
  if (latest > current) {
    var jump = document.createElement("a");
    jump.className = "brief-latest";
    jump.href = encodeURIComponent(latest + SUFFIX);
    jump.textContent = "최신 " + latest.slice(5).replace("-", ".") + " »";
    jump.title = "최신 브리핑 (" + latest + ")으로 이동";
    jump.setAttribute("aria-label", jump.title);
    row.appendChild(jump);
    if (window.matchMedia("(max-width:520px)").matches) input.placeholder = "전체 브리핑 검색";
  }
  bar.appendChild(row);
  bar.appendChild(panel);
  document.body.insertBefore(bar, document.body.firstChild);

  var loadState = 0; // 0: 불러오기 전, 1: 불러오는 중, 2: 완료
  function loadData() {
    if (loadState) return;
    loadState = 1;
    var dates = DATES.indexOf(current) < 0 ? DATES.concat(current) : DATES;
    var left = dates.length;
    dates.forEach(function (date) {
      var script = document.createElement("script");
      script.charset = "utf-8";
      script.src = "search/" + date + ".js";
      script.onload = script.onerror = function () {
        left -= 1;
        if (!left) { loadState = 2; render(); }
      };
      document.head.appendChild(script);
    });
  }

  function splitTerms(query) {
    return query.toLowerCase().split(/\s+/).filter(Boolean);
  }

  // 검색어와 겹치는 구간을 [시작, 끝] 목록으로 돌려준다.
  function findRanges(text, terms) {
    var lower = text.toLowerCase();
    var ranges = [];
    terms.forEach(function (term) {
      for (var at = lower.indexOf(term); at >= 0; at = lower.indexOf(term, at + term.length)) {
        ranges.push([at, at + term.length]);
      }
    });
    ranges.sort(function (a, b) { return a[0] - b[0]; });
    return ranges.reduce(function (merged, r) {
      var last = merged[merged.length - 1];
      if (last && r[0] <= last[1]) last[1] = Math.max(last[1], r[1]);
      else merged.push(r);
      return merged;
    }, []);
  }

  // 검색 데이터는 외부 기사에서 온 글이므로 HTML로 해석하지 않고 글자로만 넣는다.
  function markedText(text, terms, className) {
    var fragment = document.createDocumentFragment();
    var done = 0;
    findRanges(text, terms).forEach(function (r) {
      fragment.appendChild(document.createTextNode(text.slice(done, r[0])));
      var mark = document.createElement("mark");
      if (className) mark.className = className;
      mark.textContent = text.slice(r[0], r[1]);
      fragment.appendChild(mark);
      done = r[1];
    });
    fragment.appendChild(document.createTextNode(text.slice(done)));
    return fragment;
  }

  function addLine(parent, className, content) {
    var line = document.createElement("div");
    line.className = className;
    line.appendChild(typeof content === "string" ? document.createTextNode(content) : content);
    parent.appendChild(line);
  }

  function render() {
    var query = input.value.trim();
    var terms = splitTerms(query);
    panel.textContent = "";
    panel.hidden = !terms.length;
    if (!terms.length) return;
    if (loadState !== 2) { addLine(panel, "brief-count", "검색 데이터를 불러오는 중입니다."); return; }

    var data = window.BRIEF_SEARCH || {};
    var hits = [];
    Object.keys(data).sort().reverse().forEach(function (date) {
      data[date].forEach(function (entry) {
        var all = (entry.t + " " + entry.x).toLowerCase();
        if (terms.every(function (term) { return all.indexOf(term) >= 0; })) hits.push({ date: date, entry: entry });
      });
    });

    var missing = DATES.filter(function (d) { return !data[d]; }).length;
    var summary = hits.length ? "검색 결과 " + hits.length + "건 (최신순)" : "검색 결과가 없습니다.";
    if (hits.length > 50) summary += ", 최근 50건만 표시";
    if (missing) summary += " / 검색 데이터가 없는 날짜 " + missing + "개";
    addLine(panel, "brief-count", summary);

    hits.slice(0, 50).forEach(function (hit) {
      var ranges = findRanges(hit.entry.x, terms);
      var from = Math.max(0, (ranges.length ? ranges[0][0] : 0) - 40);
      var snippet = (from ? "…" : "") + hit.entry.x.slice(from, from + 130) + (from + 130 < hit.entry.x.length ? "…" : "");
      var link = document.createElement("a");
      link.href = encodeURIComponent(hit.date + SUFFIX) + "#find=" + encodeURIComponent(query) + "&n=" + (Number(hit.entry.n) || 0);
      addLine(link, "when", hit.date + (hit.date === current ? " (지금 보는 브리핑)" : ""));
      addLine(link, "head", markedText(hit.entry.t, terms));
      addLine(link, "snip", markedText(snippet, terms));
      link.addEventListener("click", function () { panel.hidden = true; });
      panel.appendChild(link);
    });
  }

  input.addEventListener("focus", function () { loadData(); render(); });
  input.addEventListener("input", function () { loadData(); render(); });
  input.addEventListener("keydown", function (event) {
    if (event.key === "Escape") { panel.hidden = true; input.blur(); }
    if (event.key === "Enter" && !event.isComposing) {
      var first = panel.querySelector("a");
      if (first) first.click();
    }
  });
  document.addEventListener("click", function (event) {
    if (!bar.contains(event.target)) panel.hidden = true;
  });

  // 검색 결과를 눌러 들어오면 해당 기사로 이동하고 검색어를 표시한다.
  function showFound() {
    document.querySelectorAll("mark.brief-hit").forEach(function (mark) {
      var parent = mark.parentNode;
      parent.replaceChild(document.createTextNode(mark.textContent), mark);
      parent.normalize();
    });
    var params = new URLSearchParams(location.hash.slice(1));
    var query = params.get("find");
    if (!query) return;
    input.value = query;
    panel.hidden = true;
    var terms = splitTerms(query);

    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (walker.nextNode()) {
      var node = walker.currentNode;
      if (!node.parentElement.closest(".brief-search,.brief-nav,script,style") && findRanges(node.nodeValue, terms).length) nodes.push(node);
    }
    nodes.forEach(function (n) { n.parentNode.replaceChild(markedText(n.nodeValue, terms, "brief-hit"), n); });

    var number = Number(params.get("n"));
    var target = null;
    if (number) {
      target = Array.prototype.filter.call(document.querySelectorAll("h2,h3"), function (h) {
        var m = h.textContent.trim().match(/^\[?(?:뉴스\s*)?(\d+)[.)\]]/);
        return m && Number(m[1]) === number;
      })[0];
    }
    target = target || document.querySelector("mark.brief-hit");
    if (target) target.scrollIntoView();
  }
  window.addEventListener("hashchange", showFound);
  showFound();
})();
