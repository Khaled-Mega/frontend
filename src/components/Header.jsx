import logoLight from "../assets/Researcher Guide logo design (1).png";
import logoDark from "../assets/Scientific research logo on navy background.png";
import { FilterIcon, Heart, Home, Moon, Sun } from "lucide-react";
import { useFilterStore } from "../store/useFilterStore";
import { Link, useLocation } from "react-router-dom";
import { useThemeStore } from "../store/useThemeStore";

function Header({ hideFilters }) {
  const { toggleJournalsFilters, toggleArticlesFilters } = useFilterStore();
  const location = useLocation().pathname;
  const { theme, setTheme } = useThemeStore();

  return (
    <div className="shadow-lg bg-base-100 sticky top-0 z-10 h-16">
      <div className="container mx-auto p-4 max-w-7xl flex justify-between items-center">
        <Link to={"/"}>
          <div className="flex items-center gap-2 select-none">
            <img
              src={theme === "light" ? logoLight : logoDark}
              alt="Logo"
              className="w-18"
            />
          </div>
        </Link>
        <div className="flex items-center gap-2">
          {!hideFilters && (location === "/" || location === "/articles") && (
            <div className="flex md:hidden gap-2">
              <button
                className="flex items-center btn-primary btn btn-xs btn-outline"
                onClick={() =>
                  location === "/"
                    ? toggleJournalsFilters()
                    : toggleArticlesFilters()
                }
              >
                <FilterIcon className="w-3" />
                <p className="text-sm">Filters</p>
              </button>
            </div>
          )}
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={theme === "dark"}
              onChange={() => setTheme(theme === "light" ? "dark" : "light")}
            />

            <div
              className="
    bg-info flex justify-between items-center w-15 h-7 rounded-full px-1
  "
            >
              <Sun className="size-4 text-yellow-500" />
              <Moon className="size-4 text-white" />
            </div>

            <div
              className="
    absolute left-1 top-01
    w-5 h-5 rounded-full bg-white
    transition-transform
    peer-checked:translate-x-8
  "
            />
          </label>
        </div>
      </div>
    </div>
  );
}

export default Header;
