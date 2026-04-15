const toggleBtn=document.getElementById("toggleBtn");
toggleBtn.addEventListener("click",()=>{
    document.body.classList.toggle("dark-mode");
});
document.getElementById("toggleBtn").onclick = function() {
    document.body.classList.toggle("dark");
}