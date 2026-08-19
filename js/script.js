function toggleDetails() {
  const details = document.getElementById("expandedHistory");
  const btn = document.getElementById("readMoreBtn");

  if (details.classList.contains("show")) {
    details.classList.remove("show");
    btn.innerHTML = "READ MORE ▾";
  } else {
    details.classList.add("show");
    btn.innerHTML = "SHOW LESS ▴";
    details.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}
