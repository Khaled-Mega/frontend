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
import { useArticlesStore } from "../store/useArticlesStore";

function ArticleDetails() {
  const { selectedArticle } = useArticlesStore();
  return (
    <div className="p-4 grow">
      <p className="text-xl font-bold">{selectedArticle.title}</p>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-4 gap-x-10 gap-y-3 justify-between">
        <div className="rounded-lg flex items-center gap-2 p-2 bg-base-100 hover:scale-[1.02] transition-all hover:rounded-xl w-[330px] m:w-full truncate">
          <div className="bg-info p-2 rounded-full text-white">
            <Link className="size-5" />
          </div>
          <div>
            <p className="text-info text-xs">DOI </p>
            <span className="text-md">{selectedArticle.doi}</span>
          </div>
        </div>
        <div className="rounded-lg flex items-center gap-2 p-2 bg-base-100  hover:scale-[1.02] transition-all hover:rounded-xl w-[330px] m:w-full truncate">
          <div className="bg-info p-2 rounded-full text-white">
            <CalendarDays className="size-5" />
          </div>
          <div>
            <p className="text-info text-xs">Publication Date </p>
            <span className="text-md">{selectedArticle.publicationDate}</span>
          </div>
        </div>
        <div className="rounded-lg flex items-center gap-2 p-2 bg-base-100  hover:scale-[1.02] transition-all hover:rounded-xl w-[330px] m:w-full truncate">
          <div className="bg-info p-2 rounded-full text-white">
            <Calendar className="size-5" />
          </div>
          <div>
            <p className="text-info text-xs">Publication Year </p>
            <span className="text-md">{selectedArticle.publicationYear}</span>
          </div>
        </div>
        <div className="rounded-lg flex items-center gap-2 p-2 bg-base-100  hover:scale-[1.02] transition-all hover:rounded-xl w-[330px] m:w-full truncate">
          <div className="bg-info p-2 rounded-full text-white">
            <Languages className="size-5" />
          </div>
          <div>
            <p className="text-info text-xs">Article Language </p>
            <span className="text-md">{selectedArticle.language}</span>
          </div>
        </div>
        <div className="rounded-lg flex items-center gap-2 p-2 bg-base-100  hover:scale-[1.02] transition-all hover:rounded-xl w-[330px] m:w-full truncate">
          <div className="flex">
            <div className="bg-info p-2 rounded-full text-white">
              <FileDown className="size-5" />
            </div>
          </div>
          <div className="truncate ">
            <p className="text-info text-xs">PDF Url </p>
            <span>{selectedArticle.pdfUrl}</span>
          </div>
          <Copy
            className="cursor-pointer"
            onClick={() => {
              navigator.clipboard.writeText(selectedArticle.pdfUrl);
              toast.success("Copied To Clipboard");
            }}
          />
        </div>
        <div className="rounded-lg flex items-center gap-2 p-2 bg-base-100  hover:scale-[1.02] transition-all hover:rounded-xl w-[330px] m:w-full truncate">
          <div className="bg-info p-2 rounded-full text-white">
            <BookOpen className="size-5" />
          </div>
          <div>
            <p className="text-info text-xs">Journal Name </p>
            <span className="text-md">{selectedArticle.journalName}</span>
          </div>
        </div>
        <div className="rounded-lg flex items-center gap-2 p-2 bg-base-100  hover:scale-[1.02] transition-all hover:rounded-xl w-[330px] m:w-full truncate">
          <div className="bg-info p-2 rounded-full text-white">
            <Hash className="size-5" />
          </div>
          <div>
            <p className="text-info text-xs">Journal ISSN </p>
            <span className="text-md">{selectedArticle.issn}</span>
          </div>
        </div>
        <div className="rounded-lg flex items-center gap-2 p-2 bg-base-100  hover:scale-[1.02] transition-all hover:rounded-xl w-[330px] m:w-full truncate">
          <div className="bg-info p-2 rounded-full text-white">
            <LockOpen className="size-5" />
          </div>
          <div>
            <p className="text-info text-xs">Is Open Access</p>
            <span className="text-md">
              {selectedArticle.isOa ? "🟢 Yes" : "🔴 No"}
            </span>
          </div>
        </div>
        <div className="rounded-lg flex items-center gap-2 p-2 bg-base-100  hover:scale-[1.02] transition-all hover:rounded-xl w-[330px] m:w-full truncate">
          <div className="bg-info p-2 rounded-full text-white">
            <BadgeCheck className="size-5" />
          </div>
          <div>
            <p className="text-info text-xs">Is In DOAJ </p>
            <span className="text-md">
              {selectedArticle.isInDoaj ? "🟢 Yes" : " 🔴 No"}
            </span>
          </div>
        </div>
        <div className="rounded-lg flex items-center gap-2 p-2 bg-base-100  hover:scale-[1.02] transition-all hover:rounded-xl w-[330px] m:w-full truncate">
          <div className="bg-info p-2 rounded-full text-white">
            <Building2 className="size-5" />
          </div>
          <div>
            <p className="text-info text-xs">Publisher Name </p>
            <span className="text-md">{selectedArticle.publisherName}</span>
          </div>
        </div>
        <div className="rounded-lg flex items-center gap-2 p-2 bg-base-100  hover:scale-[1.02] transition-all hover:rounded-xl w-[330px] m:w-full truncate relative hover:tt:flex">
          <div className="bg-info p-2 rounded-full text-white">
            <BarChart3 className="size-5" />
          </div>
          <div>
            <p className="text-info text-xs">Number Of Citations </p>
            <span className="text-md">
              {Number(selectedArticle.numOfCitation) > 10000
                ? Number(selectedArticle.numOfCitation).toLocaleString(3) +
                  " ⚠️"
                : Number(selectedArticle.numOfCitation).toLocaleString(3)}
            </span>
          </div>
          <div className="absolute hidden tt -bottom-8 left-1/2 transform -translate-x-1/2 flex-col justify-center items-center">
            <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-transparent border-t-info"></div>
            <p className="text-warning">This Number Maybey Wrong</p>
          </div>
        </div>
        <div className="rounded-lg flex items-center gap-2 p-2 bg-base-100  hover:scale-[1.02] transition-all hover:rounded-xl w-[330px] m:w-full truncate">
          <div className="bg-info p-2 rounded-full text-white">
            <FileCheck className="size-5" />
          </div>
          <div>
            <p className="text-info text-xs">Has Full text </p>
            <span className="text-md">
              {selectedArticle.hasFullText ? "🟢 Yes" : "🔴 No"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ArticleDetails;
