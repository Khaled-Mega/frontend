import { useEffect, useRef, useState } from "react";

import ArticlesFilter from "../components/ArticlesFilter";
import ArticleCard from "../components/ArticleCard";

import { ArrowLeft, Search } from "lucide-react";

import { useFilterStore } from "../store/useFilterStore";
import { useArticlesStore } from "../store/useArticlesStore";
import { useJournalsStore } from "../store/useJournalsStore";

function Articles() {
  const {
    setArticlesFilter,
    articlesFilter,
    showArticlesFilters,
    toggleArticlesFilters,
  } = useFilterStore();
  const { isLoading, setArticles, articles, setArticlesEmpty, setEndSearch } =
    useArticlesStore();
  const { page, setPage } = useJournalsStore();

  // local فقط للـ inputs
  const [localFilters, setLocalFilters] = useState(articlesFilter);
  const debounceRef = useRef(null);
  const [searchBy, setSearchBy] = useState("Title");

  // debounce قصير → تحديث store
  useEffect(() => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setArticlesFilter(localFilters);
    }, 100);

    return () => clearTimeout(debounceRef.current);
  }, [localFilters]);

  return (
    <div className="relative flex max-w-full">
      <div className="container max-w-7xl mx-auto py-4 px-2">
        <div
          className={`mx-auto max-w-full flex gap-1 flex-col sm:w-lg mb-4 ${
            showArticlesFilters && "hidden"
          }`}
        >
          <div className="w-fit text-base-content flex gap-1 rounded-lg overflow-hidden bg-base-100">
            <div
              className={`${searchBy === "Title" && "bg-base-300"} px-3 py-1 cursor-pointer`}
              onClick={() => {
                setSearchBy("Title");
                setLocalFilters({ ...localFilters, title: "" });
              }}
            >
              Title
            </div>
            <div
              className={`${searchBy === "DOI" && "bg-base-300"} px-3 py-1 cursor-pointer`}
              onClick={() => {
                setSearchBy("DOI");
                setLocalFilters({ ...localFilters, doi: "" });
              }}
            >
              DOI
            </div>
          </div>
          <div className="flex gap-2">
            <label className="input w-full">
              <Search className="size-4" />
              <input
                type="search"
                placeholder={
                  searchBy === "Title" ? `Search By Title` : "Search By DOI"
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") setArticles(page);
                }}
                onChange={(e) =>
                  searchBy === "Title"
                    ? setLocalFilters({
                        ...localFilters,
                        title: e.target.value,
                      })
                    : setLocalFilters({
                        ...localFilters,
                        doi: e.target.value,
                      })
                }
                value={
                  searchBy === "Title" ? localFilters.title : localFilters.doi
                }
                className="w-full"
              />
            </label>

            <button
              className={`btn bg-info text-white font-bold ${
                isLoading ? "tab-disabled" : ""
              }`}
              onClick={() => {
                if (page === 0) setArticlesEmpty();
                setEndSearch(false);
                setArticles(0);
              }}
            >
              Search
            </button>
          </div>
        </div>
        <div className="flex gap-8">
          <div
            className={`sm:w-full md:w-[320px] md:sticky md:top-20 md:left-0 h-fit md:flex bg-base-100 ${
              showArticlesFilters ? "flex flex-col w-full" : "hidden"
            }`}
          >
            <div className="md:hidden p-3 border-b border-gray-300">
              <ArrowLeft onClick={() => toggleArticlesFilters()} />
            </div>
            <ArticlesFilter
              localFilters={localFilters}
              setLocalFilters={setLocalFilters}
            />
          </div>
          <div
            className={`grow flex flex-col gap-4 max-w-full ${
              showArticlesFilters ? "hidden" : "flex"
            }`}
          >
            {isLoading &&
              Array.from({ length: 5 }).map((_, i) => (
                <div className="w-full h-80 skeleton" key={i}></div>
              ))}

            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
            <div className="w-full flex justify-center">
              <button
                className="btn btn-info w-fit text-white"
                onClick={() => setPage((prev) => prev + 1)}
              >
                Show More
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Articles;
