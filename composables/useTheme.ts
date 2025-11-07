// composables/useTheme.ts
import { ref, watch, onMounted } from "vue";

type Theme = "light" | "dark";

// Store theme outside component logic to persist across composable calls
const currentTheme = ref<Theme>("light");
const isInitialized = ref(false);

export function useTheme() {
  const setTheme = (newTheme: Theme) => {
    if (typeof window === "undefined") return; // Guard against SSR

    currentTheme.value = newTheme;
    localStorage.setItem("theme", newTheme);
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const toggleTheme = () => {
    setTheme(currentTheme.value === "light" ? "dark" : "light");
  };

  // Client-side initialization logic
  const initializeTheme = () => {
    if (typeof window !== "undefined" && !isInitialized.value) {
      const savedTheme = localStorage.getItem("theme") as Theme | null;
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;

      if (savedTheme) {
        setTheme(savedTheme);
      } else if (prefersDark) {
        setTheme("dark");
      } else {
        setTheme("light"); // Explicitly set default
      }

      // Watch for system changes ONLY if no theme is saved
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      mediaQuery.addEventListener("change", e => {
        if (!localStorage.getItem("theme")) {
          setTheme(e.matches ? "dark" : "light");
        }
      });

      isInitialized.value = true;
    }
  };

  // Ensure initialization runs only once on the client
  onMounted(initializeTheme);

  return {
    theme: currentTheme, // Return the shared ref
    setTheme,
    toggleTheme,
  };
}
