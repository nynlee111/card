(function () {
  const email = "nyl@inbody.com";
  const card = document.getElementById("card");
  const copyBtn = document.getElementById("copyBtn");
  const toast = document.getElementById("toast");

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2200);
  }

  copyBtn.addEventListener("click", function () {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(
        function () {
          showToast("이메일이 복사되었습니다.");
        },
        function () {
          showToast("복사에 실패했습니다. 주소를 직접 선택해 주세요.");
        }
      );
    } else {
      showToast(email);
    }
  });

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reduceMotion && card) {
    card.addEventListener("mousemove", function (e) {
      var rect = card.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      var midX = rect.width / 2;
      var midY = rect.height / 2;
      var rotY = ((x - midX) / midX) * 6;
      var rotX = ((midY - y) / midY) * 6;
      card.style.transform =
        "perspective(900px) rotateX(" + rotX + "deg) rotateY(" + rotY + "deg)";
    });

    card.addEventListener("mouseleave", function () {
      card.style.transform = "";
    });
  }
})();
