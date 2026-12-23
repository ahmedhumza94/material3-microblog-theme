/* Finished Reading — enhance Micro.blog's bookshelf markup into Material cards. */
(function () {
  var books = document.querySelectorAll(".bookshelf_book");
  if (!books.length) return;

  var section = books[0].parentElement;
  if (section) section.classList.add("bookshelf-grid");

  var title = document.querySelector(".page-title");
  if (title && !document.querySelector(".bookshelf-eyebrow")) {
    var eyebrow = document.createElement("p");
    eyebrow.className = "bookshelf-eyebrow";
    eyebrow.innerHTML = '<span class="status-dot" aria-hidden="true"></span>Reading log · ' +
      books.length + (books.length === 1 ? " book" : " books");
    title.parentNode.insertBefore(eyebrow, title);
  }

  books.forEach(function (book) {
    var img = book.querySelector("img");
    if (img) {
      img.src = img.src.replace("/photos/100px/", "/photos/300px/");
      img.removeAttribute("align");
      img.removeAttribute("style");
      img.loading = "lazy";
    }
    var meta = document.createElement("div");
    meta.className = "bookshelf-meta";
    var t = book.querySelector(".bookshelf_title");
    var a = book.querySelector(".bookshelf_author");
    if (t) meta.appendChild(t);
    if (a) meta.appendChild(a);
    var chip = document.createElement("span");
    chip.className = "bookshelf-chip";
    chip.textContent = "Finished";
    meta.appendChild(chip);
    book.querySelectorAll("br").forEach(function (br) { br.remove(); });
    book.appendChild(meta);
    book.removeAttribute("style");
  });
})();
