let toggle = document.getElementById("toggle");

if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
    toggle.textContent = "🌙";
}else{
    document.body.classList.remove("dark");
    toggle.textContent = "☀️";
}


toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        toggle.textContent = "🌙";
    }else{
        localStorage.setItem("theme", "light");
        toggle.textContent = "☀️";
    }
});