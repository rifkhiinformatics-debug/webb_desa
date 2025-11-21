document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('header nav');

    // Toggle Navigasi
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function() {
            // Mengubah display/height dari nav
            nav.classList.toggle('show-menu'); 
        });
    }

    // ... (kode untuk Intersection Observer jika Anda menggunakannya)
});