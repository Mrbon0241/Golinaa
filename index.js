const humb = document.getElementById("humburger");
const n_list = document.getElementById("nav_list");
humb.onclick = () => {
    n_list.classList.toggle("open");
}