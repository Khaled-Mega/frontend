import { useEffect, useRef, useState } from "react";
import { useFilterStore } from "../store/useFilterStore";
import { useJournalsStore } from "../store/useJournalsStore";
import capitalize from "../lib/capitalize";
import { useAutoCompleteStore } from "../store/useAutoCompleteStore";

function FilterSidebar({ localFilters, setLocalFilters }) {
  const { setJournalEmpty, setEndSearch, setJornals, isBest, page } =
    useJournalsStore();
  const { setFilters } = useFilterStore();
  const {
    autoComplete,
    autoCompleteResult,
    clearAutoComplete,
    menuType,
    setMenuType,
    setShowMenu,
    showMenu,
  } = useAutoCompleteStore();
  const debounceRef = useRef(null);

  // debounce قصير → تحديث autocomplete عند تغيير القيم المرتبطة
  useEffect(() => {
    clearTimeout(debounceRef.current);
    const data = [];

    if (localFilters.keywords) {
      data.push({ query: localFilters.keywords, path: "topics" });
    }
    if (localFilters.publisherName) {
      data.push({ query: localFilters.publisherName, path: "publishers" });
    }
    if (localFilters.journalName) {
      data.push({ query: localFilters.journalName, path: "sources" });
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
  }, [
    localFilters.keywords,
    localFilters.publisherName,
    localFilters.journalName,
    autoComplete,
  ]);

  const handleSelect = (item) => {
    setShowMenu(false);
    clearAutoComplete();
    if (menuType === "topics") {
      setLocalFilters((prev) => ({ ...prev, keywords: item.display_name }));
    }
    if (menuType === "sources") {
      setLocalFilters((prev) => ({ ...prev, journalName: item.display_name }));
    }
    if (menuType === "publishers") {
      setLocalFilters((prev) => ({
        ...prev,
        publisherName: item.display_name,
      }));
    }
  };
  return (
    <div className="flex flex-col gap-3">
      <h2 className="font-bold text-xl">Filters</h2>
      <div className="relative">
        <p className="mb-2 text-sm w-full">Publisher Name :</p>
        <input
          type="text"
          name="PublisherName"
          placeholder="Publisher Name"
          className="input input-sm w-full"
          value={localFilters.publisherName}
          onChange={(e) => {
            if (e.target.value) {
              setShowMenu(true);
              setMenuType("publishers");
            } else setShowMenu(false);
            setLocalFilters((prev) => ({
              ...prev,
              publisherName: e.target.value,
            }));
          }}
        />
        {showMenu && menuType === "publishers" && (
          <div
            className={`dropdown-content bg-base-100 rounded-box z-10 w-80 p-2 max-w-full mt-3 shadow border h-52 overflow-y-auto absolute top-14`}
          >
            {(autoCompleteResult.publishers || []).map((t) => {
              return (
                <div
                  className="p-2 hover:bg-base-200 cursor-pointer rounded"
                  key={t.id}
                  onClick={(e) => {
                    const id = t.id.replace("https://openalex.org/", "");
                    handleSelect(t);
                    setLocalFilters((prev) => ({
                      ...prev,
                      publisherName: t.display_name,
                      publisherNameId: id,
                    }));
                  }}
                >
                  {t.display_name}
                </div>
              );
            })}
          </div>
        )}
      </div>
      <div>
        <div>
          <p className="mb-2 text-sm w-full">
            Article Processing Charges (APC) :
          </p>
          <div>
            <label>
              <p>
                Max APC{" "}
                <span className="text-info">${localFilters.APC || 0}</span>{" "}
                :{" "}
              </p>
              <input
                type="range"
                name="maxAPC"
                className="range range-sm mt-1 range-info"
                defaultValue={localFilters.APC}
                min={0}
                max={10000}
                onChange={(e) => {
                  setLocalFilters({
                    ...localFilters,
                    APC: Number(e.target.value),
                  });
                }}
              />
            </label>
          </div>
        </div>
      </div>
      <div>
        <p className="mb-2 text-sm w-full">Time To Publication :</p>
        <input
          type="text"
          placeholder="Time To Publication"
          className="input input-sm w-full"
          value={localFilters.timeToPublication}
          onChange={(e) =>
            setLocalFilters({
              ...localFilters,
              timeToPublication: e.target.value,
            })
          }
        />
      </div>
      <div className={`${!isBest && "hidden"}`}>
        <label>
          <p>Quartile: </p>
          <div className="flex justify-between">
            <div className="flex gap-1 items-center">
              <input
                type="radio"
                name="quartile"
                className="radio radio-sm mt-1 radio-info"
                value={"Q1"}
                checked={localFilters.quartile === "Q1"}
                id="q1"
                onChange={(e) => {
                  setLocalFilters({
                    ...localFilters,
                    quartile: e.target.value,
                  });
                }}
              />
              <label htmlFor="q1" className="text-sm">
                Q1
              </label>
            </div>
            <div className="flex gap-1 items-center">
              <input
                type="radio"
                name="quartile"
                className="radio radio-sm mt-1 radio-info"
                value={"Q2"}
                checked={localFilters.quartile === "Q2"}
                id="q2"
                onChange={(e) => {
                  setLocalFilters({
                    ...localFilters,
                    quartile: e.target.value,
                  });
                }}
              />
              <label htmlFor="q2" className="text-sm">
                Q2
              </label>
            </div>
            <div className="flex gap-1 items-center">
              <input
                type="radio"
                name="quartile"
                className="radio radio-sm mt-1 radio-info"
                value={"Q3"}
                checked={localFilters.quartile === "Q3"}
                id="q3"
                onChange={(e) => {
                  setLocalFilters({
                    ...localFilters,
                    quartile: e.target.value,
                  });
                }}
              />
              <label htmlFor="q3" className="text-sm">
                Q3
              </label>
            </div>
            <div className="flex gap-1 items-center">
              <input
                type="radio"
                name="quartile"
                className="radio radio-sm mt-1 radio-info"
                value={"Q4"}
                checked={localFilters.quartile === "Q4"}
                id="q4"
                onChange={(e) => {
                  setLocalFilters({
                    ...localFilters,
                    quartile: e.target.value,
                  });
                }}
              />
              <label htmlFor="q4" className="text-sm">
                Q4
              </label>
            </div>
          </div>
        </label>
      </div>
      <div className="relative">
        <label>
          <p>Main Topic </p>
          <input
            type="text"
            name="mainTopic"
            className="input input-sm mt-1 input-info"
            placeholder="Dentistry, Engineering etc..."
            value={localFilters.keywords}
            onChange={(e) => {
              if (e.target.value) {
                setMenuType("topics");
                setShowMenu(true);
              } else setShowMenu(false);
              setLocalFilters((prev) => ({
                ...prev,
                keywords: e.target.value,
              }));
            }}
          />
          {showMenu && menuType === "topics" && (
            <div
              className={`dropdown-content bg-base-100 rounded-box z-10 w-80 p-2 max-w-full mt-3 shadow border h-52 overflow-y-auto absolute top-14`}
            >
              {(autoCompleteResult.topics || []).map((t) => {
                return (
                  <div
                    className="p-2 hover:bg-base-200 cursor-pointer rounded"
                    onClick={(e) => {
                      const id = t.id.replace("https://openalex.org/", "");
                      handleSelect(t);
                      setLocalFilters((prev) => ({
                        ...prev,
                        keywords: t.display_name,
                        keywordId: id,
                      }));
                    }}
                  >
                    {t.display_name}
                  </div>
                );
              })}
            </div>
          )}
        </label>
      </div>
      <div>
        <button
          className="btn btn-info text-white w-full"
          onClick={() => {
            setFilters(localFilters);
            if (page === 0) setJournalEmpty();
            setEndSearch(false);
            setJornals(0);
          }}
        >
          Apply Filters
        </button>
      </div>
    </div>
  );
}

export default FilterSidebar;
