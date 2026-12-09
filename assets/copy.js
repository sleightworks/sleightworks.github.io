// 質問の文（pre.prompt）の上に「コピー」ボタンを付ける。
// コピーできないブラウザでは、文を選んだ状態にして、長押しでコピーするよう案内する。
// スクリプトが動かなくても、文はそのまま見えて、今までどおり手でコピーできる。どこにも情報を送らない。
(function () {
  function selectText(el) {
    var range = document.createRange();
    range.selectNodeContents(el);
    var sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }

  function show(button, text) {
    button.textContent = text;
    clearTimeout(button._timer);
    button._timer = setTimeout(function () { button.textContent = "コピー"; }, 2500);
  }

  function copy(pre, button) {
    var text = pre.textContent;
    var fallback = function () {
      selectText(pre);
      show(button, "選んだ文を長押しでコピーしてください");
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { show(button, "コピーしました"); }, fallback);
    } else {
      fallback();
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var pres = document.querySelectorAll("pre.prompt");
    for (var i = 0; i < pres.length; i++) {
      (function (pre) {
        var bar = document.createElement("div");
        bar.className = "copy-bar";
        var button = document.createElement("button");
        button.type = "button";
        button.className = "copy-button";
        button.textContent = "コピー";
        button.addEventListener("click", function () { copy(pre, button); });
        bar.appendChild(button);
        pre.parentNode.insertBefore(bar, pre);
      })(pres[i]);
    }
  });
})();
