/* ===============================
   MAIN JAVASCRIPT
   =============================== */

/* Currently basic — can expand later for animations or dynamic effects */

/* Example: Smooth scroll to anchors */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        let target = document.querySelector(this.getAttribute('href'));
        if(target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

/* You can add more JS later for menu toggles, sliders, or music previews */
