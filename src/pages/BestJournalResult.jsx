import JournalCard from "../components/JournalCard";
import { useBestJournalStore } from "../store/useBestJournalStore";

export default function BestJournalResult() {
  const { bestJournals } = useBestJournalStore();
  return (
    <div className=" container mx-auto max-w-7xl m-10 flex flex-col gap-5">
      {bestJournals.map((j) => {
        return <JournalCard journal={j} />;
      })}
    </div>
  );
}
