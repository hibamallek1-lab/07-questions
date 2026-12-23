const btns = document.querySelectorAll(".question-btn");

btns.forEach(function (btn) {
  btn.addEventListener("click", function (e) {
    const question = e.currentTarget.parentElement.parentElement;
    closeOthers(question);
    question.classList.toggle("show-text");
  });
});

function closeOthers(current) {
  let prev = current.previousElementSibling;
  while (prev) {
    if (prev.classList.contains("show-text")) {
      prev.classList.remove("show-text");
    }
    prev = prev.previousElementSibling;
  }

  let next = current.nextElementSibling;
  while (next) {
    if (next.classList.contains("show-text")) {
      next.classList.remove("show-text");
    }
    next = next.nextElementSibling;
  }
}
