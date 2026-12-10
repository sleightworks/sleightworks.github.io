// 使い方の検索: search-index.js（ページと見出しごとの文）から、言葉を全部含む項目を探して並べる。
// 端末の中だけで探し、入れた言葉はどこにも送らない。
(function () {
  // 全角・半角、大文字・小文字、カタカナ・ひらがなの違いを無くして比べる
  function norm(s) {
    return s.normalize("NFKC").toLowerCase().replace(/[ァ-ヶ]/g, function (c) {
      return String.fromCharCode(c.charCodeAt(0) - 0x60);
    });
  }
  function esc(s) {
    return s.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }
  function count(hay, term) {
    var n = 0, i = hay.indexOf(term);
    while (i >= 0) { n++; i = hay.indexOf(term, i + term.length); }
    return n;
  }
  // 最初に当たった所の前後を切り出し、言葉に印を付ける（norm は 1 文字ずつの置き換えなので、位置は元の文と同じ）
  function snippet(text, terms) {
    var t = norm(text), first = -1;
    terms.forEach(function (w) { var i = t.indexOf(w); if (i >= 0 && (first < 0 || i < first)) first = i; });
    if (first < 0) return esc(text.slice(0, 90)) + (text.length > 90 ? "…" : "");
    var from = Math.max(0, first - 30), to = Math.min(text.length, first + 90);
    var part = text.slice(from, to), np = t.slice(from, to), marks = [];
    terms.forEach(function (w) {
      var i = np.indexOf(w);
      while (i >= 0) { marks.push([i, i + w.length]); i = np.indexOf(w, i + w.length); }
    });
    marks.sort(function (a, b) { return a[0] - b[0]; });
    var out = "", pos = 0;
    marks.forEach(function (m) {
      if (m[0] < pos) return;
      out += esc(part.slice(pos, m[0])) + "<mark>" + esc(part.slice(m[0], m[1])) + "</mark>";
      pos = m[1];
    });
    out += esc(part.slice(pos));
    return (from > 0 ? "…" : "") + out + (to < text.length ? "…" : "");
  }

  document.addEventListener("DOMContentLoaded", function () {
    var q = new URLSearchParams(location.search).get("q") || "";
    document.getElementById("find-q").value = q;
    var boxes = document.querySelectorAll('.toc-search input[name="q"]');
    for (var b = 0; b < boxes.length; b++) boxes[b].value = q;
    var terms = norm(q).split(/[\s　]+/).filter(function (w) { return w; });
    if (!terms.length) return;
    var hits = [];
    (window.MANUAL_INDEX || []).forEach(function (s) {
      var page = norm(s.page), head = norm(s.head), text = norm(s.text), all = page + " " + head + " " + text;
      if (!terms.every(function (w) { return all.indexOf(w) >= 0; })) return;
      var score = 0;
      terms.forEach(function (w) { score += count(page, w) * 20 + count(head, w) * 10 + Math.min(count(text, w), 5); });
      hits.push({ s: s, score: score });
    });
    hits.sort(function (a, b) { return b.score - a.score; });
    document.getElementById("find-summary").textContent =
      hits.length ? "「" + q + "」を含む項目が " + hits.length + " 件あります。" : "「" + q + "」を含む項目は見つかりませんでした。";
    document.getElementById("find-results").innerHTML = hits.slice(0, 50).map(function (h) {
      var s = h.s, name = s.head ? s.page + " ＞ " + s.head : s.page;
      return '<li><a href="' + esc(s.url) + '">' + esc(name) + "</a><p>" + snippet(s.text, terms) + "</p></li>";
    }).join("");
  });
})();
