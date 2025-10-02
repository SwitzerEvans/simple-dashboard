const hamburger = document.getElementById('hamburger');
const sideBar = document.getElementById('sidebar');
const closeSideBar = document.getElementById('close-icon');

hamburger.addEventListener('click', function() {
    sideBar.classList.toggle('sidebar-active');
});

closeSideBar.addEventListener('click', function() {
    sideBar.classList.toggle('sidebar-active');
})

