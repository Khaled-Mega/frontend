import { Search, ArrowLeft } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import JournalCard from "../components/JournalCard";
import FilterSidebar from "../components/FiltersSidebar";
import ChangeMoney from "../components/ChangeMoney";

import { useJournalsStore } from "../store/useJournalsStore";
import { useFilterStore } from "../store/useFilterStore";
import { useAutoCompleteStore } from "../store/useAutoCompleteStore";

import capitalize from "../lib/capitalize";

function Home() {
  const {
    journals,
    isLoading,
    setJornals,
    setJournalEmpty,
    setEndSearch,
    status,
    isBest,
    setIsBest,
    page,
    setPage,
  } = useJournalsStore();

  const { setFilters, showJournalsFilters, toggleJournalsFilters, filters } =
    useFilterStore();

  const {
    autoCompleteResult,
    showMenu,
    setShowMenu,
    menuType,
    setMenuType,
    clearAutoComplete,
  } = useAutoCompleteStore();

  // local فقط للـ inputs
  const [localFilters, setLocalFilters] = useState(filters);
  const [searchBy, setSearchBy] = useState("Name");
  const [sidebarState, setSidebarState] = useState("Filters");

  // infinite scroll (مصبوط)
  const debounceRef = useRef(null);
  const inputRef = useRef(null);

  // debounce قصير → تحديث store
  useEffect(() => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setFilters(localFilters);
    }, 100);

    return () => clearTimeout(debounceRef.current);
  }, [localFilters]);

  const handleSelect = (item) => {
    setShowMenu(false);
    clearAutoComplete();
    if (menuType === "topics") {
      setLocalFilters((prev) => ({ ...prev, keywords: item.display_name }));
    }
    if (menuType === "sources") {
      setLocalFilters((prev) => ({ ...prev, journalName: item.display_name }));
    }
  };
  return (
    <div className="relative flex max-w-full">
      <div className="container max-w-7xl mx-auto py-4 px-2 ">
        <div className="flex justify-end mb-4">
          <button
            className={`btn w-fit ${isBest ? "btn-info text-white" : "btn-outline text-info"} border-info rounded-xl`}
            onClick={() => {
              setIsBest();
              if (!isBest) setLocalFilters({ ...localFilters, quartile: "Q1" });
              else setLocalFilters({ ...localFilters, quartile: "All" });
            }}
          >
            Find The Best Journal For You
          </button>
        </div>
        <div className="flex flex-col grow">
          <div
            className={`mx-auto max-w-full flex gap-1 flex-col sm:w-lg mb-4 relative ${
              showJournalsFilters && "hidden"
            }`}
          >
            <div className="w-fit text-base-content flex gap-1 rounded-lg overflow-hidden bg-base-100">
              <div
                className={`${searchBy === "Name" && "bg-base-300"} px-3 py-1 cursor-pointer`}
                onClick={() => {
                  setSearchBy("Name");
                  setLocalFilters({ ...localFilters, journalName: "" });
                }}
              >
                Name
              </div>
              <div
                className={`${searchBy === "ISSN" && "bg-base-300"} px-3 py-1 cursor-pointer`}
                onClick={() => {
                  setSearchBy("ISSN");
                  setShowMenu(false);
                  setLocalFilters({ ...localFilters, journalIssn: "" });
                }}
              >
                ISSN
              </div>
            </div>
            <div className="flex gap-2 relative">
              <label className="input w-full relative">
                <Search className="size-4" />
                <input
                  type="search"
                  placeholder={`${searchBy === "Name" ? "Search By Name" : "Search By ISSN"}`}
                  value={
                    searchBy === "Name"
                      ? localFilters.journalName
                      : localFilters.journalIssn
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter") setJornals(page);
                  }}
                  onChange={(e) => {
                    searchBy === "ISSN"
                      ? setLocalFilters((prev) => ({
                          ...prev,
                          journalIssn: e.target.value,
                        }))
                      : setLocalFilters((prev) => ({
                          ...prev,
                          journalName: capitalize(e.target.value),
                        }));
                    if (e.target.value && searchBy === "Name") {
                      setMenuType("sources");
                      setShowMenu(true);
                    } else setShowMenu(false);
                  }}
                  className="w-full"
                  ref={inputRef}
                />
              </label>

              <button
                className={`btn bg-info text-white font-bold ${
                  isLoading ? "tab-disabled" : ""
                }`}
                onClick={() => {
                  if (page === 0) setJournalEmpty();
                  setEndSearch();
                  setJornals(0);
                }}
              >
                Search
              </button>
            </div>
            {showMenu && menuType === "sources" && (
              <div
                className={`dropdown-content bg-base-100 rounded-box z-10 p-2 w-full mt-3 shadow border h-52 overflow-y-auto absolute top-18`}
              >
                {autoCompleteResult.sources.map((t) => {
                  return (
                    <div
                      className="p-2 hover:bg-base-200 cursor-pointer rounded"
                      onClick={() => {
                        handleSelect(t);
                      }}
                    >
                      {t.display_name}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="flex gap-6 grow">
            <div
              className={`w-fit flex-col md:sticky md:top-20 md:left-0 h-fit md:flex bg-base-100 ${
                showJournalsFilters ? "flex w-full" : "hidden"
              }`}
            >
              <div className="md:hidden p-3 border-b border-gray-300">
                <ArrowLeft onClick={() => toggleJournalsFilters()} />
              </div>

              <div className="flex h-8 rounded-3xl">
                <div
                  className={`grow ${
                    sidebarState === "Filters" ? "bg-base-300" : "bg-base-100"
                  } flex justify-center items-center cursor-pointer`}
                  onClick={() => setSidebarState("Filters")}
                >
                  Filters
                </div>

                <div
                  className={`grow ${
                    sidebarState === "Currancy" ? "bg-base-300" : "bg-base-100"
                  } flex justify-center items-center cursor-pointer`}
                  onClick={() => setSidebarState("Currancy")}
                >
                  Currancy
                </div>
              </div>

              <div className="sm:w-full md:w-xs bg-base-100 p-3 grow">
                {sidebarState === "Filters" ? (
                  <FilterSidebar
                    localFilters={localFilters}
                    setLocalFilters={setLocalFilters}
                  />
                ) : (
                  <ChangeMoney />
                )}
              </div>
            </div>

            <div
              className={`gap-6 flex-col w-full md:flex ${
                showJournalsFilters ? "hidden" : "flex"
              }`}
            >
              <div className="gap-6 flex-col w-full md:flex">
                {journals.map((journal) => (
                  <JournalCard journal={journal} key={journal.id} />
                ))}
                {isLoading &&
                  Array.from({ length: 5 }).map((_, i) => (
                    <div className="w-full h-80 skeleton" key={i}></div>
                  ))}
                {status.endSearch && (
                  <p className="text-center text-gray-500 text-lg">
                    {status.message}
                  </p>
                )}
                <div className="w-full flex justify-center">
                  <button
                    className="btn btn-info w-fit text-white"
                    onClick={() => setPage((prev) => prev + 1)}
                    disabled={status.endSearch || isLoading}
                  >
                    Show More
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Home;
