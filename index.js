function showPage(hero){
    document.querySelectorAll("section").forEach(sec=> sec.classList.remove('active'));
    document.getElementById(hero).classList.add("active");
}