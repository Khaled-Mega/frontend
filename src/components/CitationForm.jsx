import { Plus } from "lucide-react";
import AuthorCard from "./AuthorCard";
import { v4 as uuid } from "uuid";
import { getArticleByDoi } from "../lib/getQuery";
import { useCitationStore } from "../store/useCitationStore";
import axios from "axios";

function CitationForm({ localCitation, setLocalCitation }) {
  const { setCitationInfo } = useCitationStore();

  function deleteAuthor(id) {
    const arr = [...localCitation.authors];
    const filtered = arr.filter((a) => a.id !== id);
    setLocalCitation({ ...localCitation, authors: filtered });
  }

  function handleChange(name, value, id) {
    const updated = localCitation.authors.map((a) =>
      a.id === id ? { ...a, [name]: value } : a,
    );

    setLocalCitation((prevCitation) => ({
      ...prevCitation,
      authors: updated,
    }));
  }

  return (
    <div className="grow">
      <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-2">
        <div>
          <label>
            <p>
              Article Title :{" "}
              <span className="text-red-500 text-sm">(required)</span>
            </p>
            <input
              type="text"
              className="input input-sm mt-1"
              value={localCitation.title}
              onChange={(e) =>
                setLocalCitation({ ...localCitation, title: e.target.value })
              }
              placeholder="Enter Article Title"
            />
          </label>
        </div>
        <div>
          <label>
            <p>
              Journal Name :{" "}
              <span className="text-red-500 text-sm">(required)</span>
            </p>
            <input
              type="text"
              className="input input-sm mt-1"
              value={localCitation.journalName}
              onChange={(e) =>
                setLocalCitation({
                  ...localCitation,
                  journalName: e.target.value,
                })
              }
              placeholder="Enter Journal Name"
            />
          </label>{" "}
        </div>
        <div>
          <label>
            <p>
              Publication Year :{" "}
              <span className="text-red-500 text-sm">(required)</span>
            </p>
            <input
              type="number"
              className="input input-sm mt-1"
              value={localCitation.year}
              onChange={(e) =>
                setLocalCitation({ ...localCitation, year: e.target.value })
              }
              placeholder="Enter Publication Year"
            />
          </label>{" "}
        </div>
        <div>
          <label>
            <p>Volume :</p>
            <input
              type="number"
              className="input input-sm mt-1"
              value={localCitation.volume}
              onChange={(e) =>
                setLocalCitation({ ...localCitation, volume: e.target.value })
              }
              placeholder="Enter Volume"
            />
          </label>{" "}
        </div>
        <div>
          <label>
            <p>Issue :</p>
            <input
              type="number"
              className="input input-sm mt-1"
              value={localCitation.issue}
              onChange={(e) =>
                setLocalCitation({ ...localCitation, issue: e.target.value })
              }
              placeholder="Enter Issue"
            />
          </label>{" "}
        </div>
        <div>
          <label>
            <p>
              Article DOI :{" "}
              <span className="text-red-500 text-sm">(required)</span>
            </p>
            <input
              type="text"
              className="input input-sm mt-1"
              value={localCitation.doi}
              onChange={(e) =>
                setLocalCitation({ ...localCitation, doi: e.target.value })
              }
              onPaste={async (e) => {
                setLocalCitation({
                  ...localCitation,
                  doi: e.clipboardData.getData("text"),
                });
                axios.get("url");
                const au = [];
                const a = await getArticleByDoi(
                  e.clipboardData.getData("text"),
                );
                const article = a[0];
                article.authorships.map((a, i) =>
                  au.push({
                    name: a.author.display_name,
                    role: a.author.display_name.includes("Group")
                      ? "Company"
                      : "Individual",
                  }),
                );
                setLocalCitation({
                  authors: au,
                  year: article.publication_year,
                  title: article.title,
                  journalName: article.primary_location.raw_source_name,
                  volume: article.biblio.volume,
                  issue: article.biblio.issue,
                  startPage: article.biblio.first_page,
                  endPage: article.biblio.last_page,
                  doi: article.doi,
                });
              }}
              placeholder="Enter Article DOI"
            />
          </label>{" "}
        </div>
        <div>
          <label>
            <p>Start Page :</p>
            <input
              type="text"
              className="input input-sm mt-1"
              value={localCitation.startPage}
              onChange={(e) =>
                setLocalCitation({
                  ...localCitation,
                  startPage: e.target.value,
                })
              }
              placeholder="Enter Start Page"
            />
          </label>{" "}
        </div>
        <div>
          <label>
            <p>End Page :</p>
            <input
              type="text"
              className="input input-sm mt-1"
              value={localCitation.endPage}
              onChange={(e) =>
                setLocalCitation({ ...localCitation, endPage: e.target.value })
              }
              placeholder="Enter End Page"
            />
          </label>{" "}
        </div>
      </div>
      <div className="mt-4">
        <button
          className="btn btn-primary"
          onClick={() => {
            const a = { name: "", role: "Individual", id: uuid() };
            setLocalCitation({
              ...localCitation,
              authors: [...localCitation.authors, a],
            });
          }}
        >
          <Plus />
          <span>Add Author</span>
        </button>

        <div className="mt-4 w-full flex flex-wrap gap-2">
          {localCitation.authors.map((a) => (
            <AuthorCard
              key={a.id}
              author={a}
              onChange={handleChange}
              onDelete={deleteAuthor}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default CitationForm;
