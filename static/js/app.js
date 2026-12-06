
// ==========================================
// DARK MODE & LIGHT MODE
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const themeToggle = document.getElementById("themeToggle");
    const root = document.documentElement;

    if (themeToggle) {

        themeToggle.addEventListener("click", function () {

            const currentTheme = root.getAttribute("data-theme");

            const newTheme =
                currentTheme === "dark" ? "light" : "dark";

            root.setAttribute("data-theme", newTheme);

            // Simpan tema yang dipilih
            try {
                localStorage.setItem("wp-theme", newTheme);
            } catch (error) {
                console.warn("Tema tidak dapat disimpan.");
            }

        });

    }

});
