/* phanidhar.dev. Puts back the theme the reader picked with the switch in
   the top bar, before anything is drawn, so a dark page never opens white
   first. With no choice saved the page follows the system. */
(function () {
  try {
    var theme = localStorage.getItem("theme");
    if (theme === "dark" || theme === "light") {
      document.documentElement.setAttribute("data-theme", theme);
    }
  } catch (error) {}
})();
