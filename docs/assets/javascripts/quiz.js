// 随堂自测：纯原生 JS，事件委托，零外部依赖。
// 点击选项 -> 立即判定：正确项标 correct；选错标 wrong 并同时高亮正确项；显示解析；可重新选择再判。
(function () {
  function judge(quiz, btn) {
    var answer = quiz.getAttribute("data-answer");
    var opts = quiz.querySelectorAll(".quiz-opt");
    opts.forEach(function (o) {
      o.classList.remove("correct", "wrong", "picked");
    });
    opts.forEach(function (o) {
      var letter = o.textContent.trim().charAt(0);
      if (letter === answer) o.classList.add("correct");
    });
    btn.classList.add("picked");
    if (btn.textContent.trim().charAt(0) !== answer) {
      btn.classList.remove("correct");
      btn.classList.add("wrong");
    }
    var exp = quiz.querySelector(".quiz-exp");
    if (exp) exp.hidden = false;
  }

  function bind() {
    document.querySelectorAll(".quiz").forEach(function (quiz) {
      if (quiz.dataset.bound) return;
      quiz.dataset.bound = "1";
      quiz.addEventListener("click", function (e) {
        var btn = e.target.closest(".quiz-opt");
        if (!btn || !quiz.contains(btn)) return;
        judge(quiz, btn);
      });
    });
  }

  if (typeof document$ !== "undefined" && document$.subscribe) {
    document$.subscribe(bind);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bind);
  } else {
    bind();
  }
})();
