import ArticleCard from "../components/ArticleCard";
import ChangeMoney from "../components/ChangeMoney";
import JournalCard from "../components/JournalCard";
import { useFavoratesStore } from "../store/useFavoratesStore";
import { useJournalsStore } from "../store/useJournalsStore";
import { HeartCrack } from "lucide-react";
import { useState } from "react";

function doajFavorates() {
  const [searchBy, setSearchBy] = useState("Journals");
  const { journalsFavorates, articlesFavorates } = useFavoratesStore();

  return (
    <>
      <div className="container mx-auto p-4 max-w-full md:max-w-7xl flex md:flex-row gap-6 flex-col">
        <div className="p-3 bg-base-100 h-fit md:sticky md:top-20">
          <ChangeMoney />
        </div>
        <div className="w-full">
          <div className="w-fit text-base-content flex gap-1 rounded-lg overflow-hidden bg-base-100 mb-5">
            <div
              className={`${searchBy === "Journals" && "bg-base-300"} px-3 py-1 cursor-pointer`}
              onClick={() => setSearchBy("Journals")}
            >
              Journals
            </div>
            <div
              className={`${searchBy === "Articles" && "bg-base-300"} px-3 py-1 cursor-pointer`}
              onClick={() => setSearchBy("Articles")}
            >
              Articles
            </div>
          </div>
          {journalsFavorates.length > 0 && searchBy === "Journals" ? (
            <div className="flex flex-col gap-6 w-full">
              {journalsFavorates.map((journal) => (
                <JournalCard journal={journal} key={journal.id} />
              ))}
            </div>
          ) : articlesFavorates.length > 0 && searchBy === "Articles" ? (
            <div className="flex flex-col gap-6 w-full">
              {articlesFavorates.map((article) => (
                <ArticleCard article={article} key={article.id} />
              ))}
            </div>
          ) : (
            <div className="flex justify-center items-center w-full h-full">
              <div className="flex items-center flex-col">
                <HeartCrack className="size-25 stroke-1" />
                <p className="md:text-4xl sm:text-2xl">No Favorates Yet</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default doajFavorates;
