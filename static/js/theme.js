const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
let savedTheme;
try {
  savedTheme = localStorage.getItem("safar.theme");
} catch {
  savedTheme = null;
}
document.documentElement.classList.toggle("dark", savedTheme ? savedTheme === "dark" : systemTheme.matches);
