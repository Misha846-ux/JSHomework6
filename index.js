import { TodoApp } from "./TodoApp.js";

// init
document.addEventListener("DOMContentLoaded", () => {
  window.todoApp = new TodoApp(document.getElementById("app"));
  
  const theme = document.getElementById("themeToggle");

  if (localStorage.getItem("theme") == "d") {
    document.body.classList.add("dark-theme");
    theme.checked = true;
  }
  theme.addEventListener("change", () => {
    if (theme.checked) {
      document.body.classList.add("dark-theme");
      localStorage.setItem("theme", "d");
    } else {
      document.body.classList.remove("dark-theme");
      localStorage.setItem("theme", "l");
    }
  });
});
