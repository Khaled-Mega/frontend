import {
  BadgeCheck,
  BarChart3,
  BookOpen,
  Building2,
  Calendar,
  CalendarDays,
  Copy,
  FileCheck,
  FileDown,
  Hash,
  Languages,
  Link,
  LockOpen,
} from "lucide-react";
import toast from "react-hot-toast";
import { useJournalsStore } from "../store/useJournalsStore";

function JournalDetails() {
  const { selectedJournal } = useJournalsStore();
  return (
    <div className="p-4 grow">
      <p className="text-xl font-bold">{selectedJournal.title}</p>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-4 gap-x-10 gap-y-3 justify-between">
        <div className="rounded-lg flex items-center gap-2 p-2 bg-base-100 hover:scale-[1.02] transition-all hover:rounded-xl">
          <div className="bg-info p-2 rounded-full text-white">
            <Link className="size-5" />
          </div>
          <div>
            <p className="text-info text-xs">DOI </p>
            <span className="text-md">{selectedJournal.link}</span>
          </div>
        </div>
        <div className="rounded-lg flex items-center gap-2 p-2 bg-base-100  hover:scale-[1.02] transition-all hover:rounded-xl">
          <div className="bg-info p-2 rounded-full text-white">
            <Languages className="size-5" />
          </div>
          <div>
            <p className="text-info text-xs">Article Country </p>
            <span className="text-md">{selectedJournal.country}</span>
          </div>
        </div>
        <div className="rounded-lg flex items-center gap-2 p-2 bg-base-100  hover:scale-[1.02] transition-all hover:rounded-xl">
          <div className="bg-info p-2 rounded-full text-white">
            <BookOpen className="size-5" />
          </div>
          <div>
            <p className="text-info text-xs">Journal Name </p>
            <span className="text-md">{selectedJournal.title}</span>
          </div>
        </div>
        <div className="rounded-lg flex items-center gap-2 p-2 bg-base-100  hover:scale-[1.02] transition-all hover:rounded-xl">
          <div className="bg-info p-2 rounded-full text-white">
            <Hash className="size-5" />
          </div>
          <div>
            <p className="text-info text-xs">Journal ISSN </p>
            <span className="text-md">
              {selectedJournal.issn + " | " + selectedJournal.eissn}
            </span>
          </div>
        </div>
        <div className="rounded-lg flex items-center gap-2 p-2 bg-base-100  hover:scale-[1.02] transition-all hover:rounded-xl">
          <div className="bg-info p-2 rounded-full text-white">
            <LockOpen className="size-5" />
          </div>
          <div>
            <p className="text-info text-xs">Is Open Access</p>
            <span className="text-md">
              {selectedJournal.oa ? "🟢 Yes" : "🔴 No"}
            </span>
          </div>
        </div>
        <div className="rounded-lg flex items-center gap-2 p-2 bg-base-100  hover:scale-[1.02] transition-all hover:rounded-xl">
          <div className="bg-info p-2 rounded-full text-white">
            <BadgeCheck className="size-5" />
          </div>
          <div>
            <p className="text-info text-xs">Is In DOAJ </p>
            <span className="text-md">
              {selectedJournal.trusted ? "🟢 Yes" : " 🔴 No"}
            </span>
          </div>
        </div>
        <div className="rounded-lg flex items-center gap-2 p-2 bg-base-100  hover:scale-[1.02] transition-all hover:rounded-xl">
          <div className="bg-info p-2 rounded-full text-white">
            <Building2 className="size-5" />
          </div>
          <div>
            <p className="text-info text-xs">Publisher Name </p>
            <span className="text-md">{selectedJournal.publisherName}</span>
          </div>
        </div>
        <div className="rounded-lg flex items-center gap-2 p-2 bg-base-100  hover:scale-[1.02] transition-all hover:rounded-xl">
          <div className="bg-info p-2 rounded-full text-white">
            <Building2 className="size-5" />
          </div>
          <div>
            <p className="text-info text-xs">Keywords </p>
            <span className="text-md">
              {selectedJournal.keywords.join(", ")}
            </span>
          </div>
        </div>
        <div className="rounded-lg flex items-center gap-2 p-2 bg-base-100  hover:scale-[1.02] transition-all hover:rounded-xl">
          <div className="bg-info p-2 rounded-full text-white">
            <Building2 className="size-5" />
          </div>
          <div>
            <p className="text-info text-xs">APCs </p>
            <span className="text-md">{selectedJournal.APCs.join(", ")}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default JournalDetails;
