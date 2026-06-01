import React, { useEffect, useRef } from "react";
import { useArticlesStore } from "../store/useArticlesStore";
import { useAutoCompleteStore } from "../store/useAutoCompleteStore";
import { useJournalsStore } from "../store/useJournalsStore";

import capitalize from "../lib/capitalize";
const ArticlesFilter = React.memo(({ localFilters, setLocalFilters }) => {
  const { setArticles, setArticlesEmpty, setEndSearch } = useArticlesStore();
  const { page } = useJournalsStore();
  const {
    autoComplete,
    autoCompleteResult,
    clearAutoComplete,
    showMenu,
    setShowMenu,
    menuType,
    setMenuType,
  } = useAutoCompleteStore();

  // Debounce for topics, journals
  const debounceRef = useRef(null);

  // debounce قصير → تحديث autocomplete عند تغيير القيم المرتبطة
  useEffect(() => {
    clearTimeout(debounceRef.current);
    const data = [];

    if (localFilters.keywords) {
      data.push({ query: localFilters.keywords, path: "topics" });
    }

    if (localFilters.journal) {
      data.push({ query: localFilters.journal, path: "sources" });
    }

    if (!data.length) {
      return () => clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(() => {
      data.forEach(({ path, query }) => {
        autoComplete(path, query);
      });
    }, 300);

    return () => clearTimeout(debounceRef.current);
  }, [localFilters.keywords, localFilters.journal, autoComplete]);
  const handleSelect = (item) => {
    setShowMenu(false);
    clearAutoComplete();
    if (menuType === "topics") {
      setLocalFilters((prev) => ({ ...prev, keywords: item.display_name }));
    }
    if (menuType === "sources") {
      setLocalFilters((prev) => ({ ...prev, journal: item.display_name }));
    }
  };

  return (
    <div className="sm:w-full md:w-[320px] bg-base-100 p-3 rounded-lg h-fit sticky top-20">
      <div>
        <h2 className="font-bold text-xl mb-3">Articles Filters</h2>
        <div className="flex flex-col gap-2">
          <div>
            <p className="mb-2 text-sm w-full">Journal :</p>
            <input
              type="text"
              placeholder="Journal Name"
              className="input input-sm w-full"
              value={localFilters.journal}
              onChange={(e) => {
                setLocalFilters((prev) => ({
                  ...prev,
                  journal: e.target.value,
                }));
                if (e.target.value) {
                  setMenuType("sources");
                  setShowMenu(true);
                } else setShowMenu(false);
              }}
            />
            {showMenu && menuType === "sources" && (
              <div className="dropdown-content bg-base-100 rounded-box z-10 w-80 p-2 max-w-full mt-3 shadow border h-52 overflow-y-auto">
                {(autoCompleteResult.sources || []).map((item) => (
                  <div
                    className="p-2 hover:bg-base-200 cursor-pointer rounded"
                    key={item.id}
                    onClick={() => {
                      const id = item.id.replace("https://openalex.org/", "");
                      handleSelect(item);
                      setLocalFilters((prev) => ({
                        ...prev,
                        id,
                      }));
                    }}
                  >
                    {item.display_name}
                  </div>
                ))}
              </div>
            )}
          </div>
          <div>
            <p className="mb-2 text-sm w-full">Publication Year :</p>
            <input
              type="text"
              placeholder="Publication Year"
              className="input input-sm w-full"
              value={localFilters.publicationYear}
              onChange={(e) =>
                setLocalFilters((prev) => ({
                  ...prev,
                  publicationYear: e.target.value,
                }))
              }
            />
          </div>
          <div>
            <p className="mb-2 text-sm w-full">Keywords :</p>
            <input
              type="text"
              placeholder="Keywords"
              className="input input-sm w-full"
              value={localFilters.keywords}
              onChange={(e) => {
                setLocalFilters((prev) => ({
                  ...prev,
                  keywords: capitalize(e.target.value),
                }));
                if (e.target.value) {
                  setMenuType("topics");
                  setShowMenu(true);
                } else setShowMenu(false);
              }}
            />
            {showMenu && menuType === "topics" && (
              <div className="dropdown-content bg-base-100 rounded-box z-10 w-80 p-2 max-w-full mt-3 shadow border h-52 overflow-y-auto">
                {(autoCompleteResult.topics || []).map((item) => (
                  <div
                    className="p-2 hover:bg-base-200 cursor-pointer rounded"
                    key={item.id}
                    onClick={() => {
                      const id = item.id.replace("https://openalex.org/", "");
                      handleSelect(item);
                      setLocalFilters((prev) => ({
                        ...prev,
                        keywordId: id,
                      }));
                    }}
                  >
                    {item.display_name}
                  </div>
                ))}
              </div>
            )}
          </div>
          <div>
            <button
              className="btn btn-info text-white font-bold w-full"
              onClick={() => {
                if (page === 0) setArticlesEmpty();
                setEndSearch(false);
                setArticles(0);
              }}
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

export default ArticlesFilter;
