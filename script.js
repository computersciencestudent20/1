const btn = document.getElementById("enterBtn");

btn.addEventListener("click", () => {
    document.getElementById("page1").classList.remove("active");
    document.getElementById("page2").classList.add("active");
});