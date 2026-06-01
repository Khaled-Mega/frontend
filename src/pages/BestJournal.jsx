import { Loader } from "lucide-react";
import PageTitle from "../components/PageTitle";
import { useBestJournalStore } from "../store/useBestJournalStore";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAutoCompleteStore } from "../store/useAutoCompleteStore";

export default function BestJournal() {
  const { bestJournalInfo, setBestJournalInfo, isLoading, getTheBestJournal } =
    useBestJournalStore();
  const { autoComplete, autoCompleteResult } = useAutoCompleteStore();
  const [page, setPage] = useState(0);
  const navigator = useNavigate();
  const debounceRef = useRef(null);

  // debounce قصير → تحديث store
  useEffect(() => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      autoComplete("topics", bestJournalInfo.keywords);
    }, 200);

    return () => clearTimeout(debounceRef.current);
  }, [bestJournalInfo.keywords]);
  const [showMenu, setShowMenu] = useState(false);
  return (
    <div className={`container mx-auto py-4 px-2 max-w-7xl`}>
      {isLoading && (
        <div className="hero-overlay absolute z-50 top-0 left-0 flex justify-center items-center">
          <div className="flex flex-col items-center">
            <Loader className="size-10 animate-spin" />
            <p>This May Take a Few Moments</p>
          </div>
        </div>
      )}
      <div className="mb-4">
        <PageTitle
          title={"Best Journals"}
          description={
            "Here you can find the best journals in your field of interest."
          }
        />
      </div>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label>
            <p>Quartile : </p>
            <select
              className="select select-sm mt-1 select-info"
              value={bestJournalInfo.quartile}
              onChange={(e) => {
                setBestJournalInfo({ quartile: e.target.value });
              }}
              name="quartile"
            >
              <option value="Q1">Q1</option>
              <option value="Q2">Q2</option>
              <option value="Q3">Q3</option>
              <option value="Q4">Q4</option>
            </select>
          </label>
        </div>
        <div>
          <label>
            <p>
              Suggested Publisher <span className="text-error">(Optional)</span>{" "}
              :{" "}
            </p>
            <select
              className="select select-sm mt-1 select-info"
              value={bestJournalInfo.publisherName}
              name="publisher"
              onChange={(e) => {
                setBestJournalInfo({ publisherName: e.target.value });
              }}
            >
              <option value="Any">Any</option>
              <option value="Springer nature">Springer Nature</option>
              <option value="Elsevier">Elsevier</option>
              <option value="Wiley">Wiley</option>
            </select>
          </label>
        </div>
        <div>
          <label>
            <p>
              Max Time To Publication{" "}
              <span className="text-error">(DOAJ Only)</span> :{" "}
            </p>
            <input
              type="number"
              name="timeToPublication"
              className="input input-sm mt-1 input-info"
              value={bestJournalInfo.timeToPublication}
              onChange={(e) => {
                setBestJournalInfo({
                  timeToPublication: Number(e.target.value),
                });
              }}
            />
          </label>
        </div>
        <div>
          <label>
            <p>Main Topic </p>
            <input
              type="text"
              name="mainTopic"
              className="input input-sm mt-1 input-info"
              placeholder="Dentistry, Engineering etc..."
              value={bestJournalInfo.keywords}
              onChange={(e) => {
                if (e.target.value === "") {
                  setShowMenu(false);
                } else setShowMenu(true);
                setBestJournalInfo({ keywords: e.target.value });
              }}
            />
            <div
              className={`dropdown-content bg-base-100 rounded-box z-10 w-80 p-2 shadow border mt-1 h-52 overflow-y-auto ${!showMenu && "hidden"}`}
            >
              {autoCompleteResult.keywords.map((t) => {
                return (
                  <div
                    className="p-2 hover:bg-base-200 cursor-pointer rounded"
                    onClick={(e) => {
                      setShowMenu(false);
                      const id = t.id.replace("https://openalex.org/", "");
                      setBestJournalInfo({
                        keywords: e.target.innerText,
                        keywordId: id,
                      });
                    }}
                  >
                    {t.display_name}
                  </div>
                );
              })}
            </div>
          </label>
        </div>
        <div>
          <label>
            <p>
              Max APC{" "}
              <span className="text-info">${bestJournalInfo.maxAPC || 0}</span>{" "}
              :{" "}
            </p>
            <input
              type="range"
              name="maxAPC"
              className="range range-sm mt-1 range-info"
              defaultValue={bestJournalInfo.maxAPC}
              min={0}
              max={10000}
              onChange={(e) => {
                setBestJournalInfo({ maxAPC: Number(e.target.value) });
              }}
            />
          </label>
        </div>
      </div>
      <div className="mt-5">
        <button
          className="btn btn-info text-white font-bold w-fit"
          onClick={async () => {
            await getTheBestJournal(page);
            navigator("result");
          }}
        >
          Search
        </button>
      </div>
    </div>
  );
}
