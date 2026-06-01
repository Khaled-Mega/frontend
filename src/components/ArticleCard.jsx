import React from "react";
import {
  Book,
  Clock,
  Heart,
  KeyRound,
  LinkIcon,
  Quote,
  UserCircle2Icon,
} from "lucide-react";
import { useArticlesStore } from "../store/useArticlesStore";
import { useState } from "react";
import { useCitationStore } from "../store/useCitationStore";
import { data, Navigate, useNavigate } from "react-router-dom";
import { useFavoratesStore } from "../store/useFavoratesStore";

function ArticleCard({ article }) {
  const { articlesFavorates, setArticlesFavorates } = useFavoratesStore();
  const { isLoading, setCitedArticle, setCitationInfo } = useCitationStore();
  const { setSelectedArticle } = useArticlesStore();
  const navigate = useNavigate();
  const v = articlesFavorates.some((f) => f.id === article.id);
  const [isFavorate, setIsFavorate] = useState(v ? true : false);
  return (
    <div className="rounded-lg p-4 mb-4 hover:scale-[1.02] shadow-xl transition-all">
      <div className="border-b-1 border-base-content relative">
        <div className="max-w-[calc(100%-30px)]">
          <a
            href={article.doi}
            className="hover:text-info transition-all"
            target="_blank"
          >
            <h2 className="text-lg">{article.title} 🔗</h2>
          </a>
        </div>
        <div className="absolute top-0 right-0">
          <Heart
            onClick={() => {
              const arr = [...articlesFavorates];
              if (!isFavorate) {
                arr.push(article);
              } else {
                arr.splice(arr.indexOf(article), 1);
              }
              setArticlesFavorates(arr);
              setIsFavorate(!isFavorate);
            }}
            className={`cursor-pointer ${isFavorate ? "fill-red-500" : ""}`}
          />
        </div>
      </div>
      <div className="relative">
        <div className="mt-3 flex gap-3">
          <div className="bg-red-200 p-1.5 rounded-md flex justify-center items-center">
            <LinkIcon className="text-red-500" />
          </div>
          <div>
            <p className="text-gray-400 text-sm mb-2">DOI : </p>
            <span className="bg-red-200 p-2 rounded-lg text-sm text-black">
              {article.doi}
            </span>
          </div>
        </div>
        <div className="flex gap-3 absolute top-0 right-0">
          <div className="">
            <span className="text-gray-400 text-sm mb-2">Issue : </span>
            <span className="text-sm text-teal-500">{article.issue}</span>
          </div>
          <div className="">
            <span className="text-gray-400 text-sm mb-2">Volume : </span>
            <span className="text-sm text-teal-500">{article.volume}</span>
          </div>
        </div>

        <div className="mt-3 flex gap-3">
          <div className="bg-cyan-200 p-1.5 rounded-md flex justify-center items-center">
            <Clock className="text-cyan-500" />
          </div>
          <div>
            <p className="text-gray-400 text-sm mb-2">Publication Date: </p>
            <span className="bg-cyan-200 p-2 rounded-lg text-sm text-black">
              {article.publicationDate}
            </span>
          </div>
        </div>
        <div className="mt-3 flex gap-3">
          <div className="bg-orange-200 p-1.5 rounded-md flex justify-center items-center">
            <Quote className="text-orange-500" />
          </div>
          <div>
            <p className="text-gray-400 text-sm mb-2">Citation Count</p>
            <span className="bg-orange-200 p-2 rounded-lg text-sm text-black">
              {article.numOfCitation?.toLocaleString(3)}
            </span>
          </div>
        </div>

        <div className="mt-3 flex gap-3">
          <div className="bg-green-200 p-1.5 rounded-md flex justify-center items-center">
            <Book className="text-green-500 " />
          </div>
          <div>
            <p className="text-gray-400 text-sm mb-2">Journal</p>
            <span className="bg-green-200 p-2 rounded-lg text-sm text-black">
              {article.journalName || "Unknown Journal"}
            </span>
          </div>
        </div>
        <div className="mt-3 flex gap-3">
          <div className="bg-yellow-200 p-1.5 rounded-md flex justify-center items-center">
            <KeyRound className="text-yellow-500" />
          </div>
          <div>
            <div>
              <p className="text-gray-400 text-sm mb-1">Topics: </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {article.topics.map((t) => (
                <span className="bg-yellow-200 p-2 rounded-lg text-sm text-black">
                  {t.display_name}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-3 flex gap-3">
          <div className="bg-purple-200 p-1.5 rounded-md flex justify-center items-center">
            <UserCircle2Icon className="text-purple-500" />
          </div>
          <div>
            <div>
              <p className="text-gray-400 text-sm mb-1">Authors: </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {article.authors.map((a, i) => (
                <span className="bg-purple-200 p-2 rounded-lg text-sm text-black">
                  {i + 1}- {a.author.display_name}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="w-full flex justify-end items-center gap-3">
          <button
            className="btn btn-info text-white font-bold"
            disabled={
              !article.title ||
              article.publicationYear > new Date().getFullYear() ||
              !article.journalName
            }
            onClick={() => {
              setCitedArticle(article);
              const au = [];
              article.authors.map((a) =>
                au.push({
                  name: a.author.display_name,
                  role: a.author.display_name.includes("Group")
                    ? "Company"
                    : "Individual",
                }),
              );
              setCitationInfo({
                authors: au,
                year: article.publicationYear,
                title: article.title,
                journalName: article.journalName,
                volume: article.volume,
                issue: article.issue,
                startPage: article.startPage,
                endPage: article.endPage,
                doi: article.doi,
              });
              navigate("/citation");
            }}
          >
            {isLoading ? "Loading..." : "Cite"}
          </button>
          <button
            className="btn-dash btn"
            onClick={() => {
              setSelectedArticle(article);
              navigate(`/articles/${article.title}`);
            }}
          >
            More
          </button>
        </div>
      </div>
    </div>
  );
}

export default React.memo(ArticleCard);
