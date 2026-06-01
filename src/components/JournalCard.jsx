import React from "react";
import {
  IdCard,
  BookCheck,
  DollarSign,
  KeyRound,
  Clock,
  Percent,
  Star,
  Heart,
} from "lucide-react";
import { useState } from "react";

import { v4 as uuidv4 } from "uuid";
import { useJournalsStore } from "../store/useJournalsStore";
import { useFavoratesStore } from "../store/useFavoratesStore";
import { useNavigate } from "react-router-dom";

const JournalCard = React.memo(({ journal }) => {
  const { journalsFavorates, setJournalsFavorates } = useFavoratesStore();
  const v = journalsFavorates.some((f) => f.id === journal.id);
  const [isFavorate, setIsFavorate] = useState(v ? true : false);

  const { setSelectedJournal } = useJournalsStore();

  const navigate = useNavigate();

  return (
    <div
      className="w-full p-3 shadow-md bg-base-100 rounded-md transition-all hover:scale-[1.02] hover:shadow-xl relative"
      key={journal.id}
    >
      <div className="mb-4">
        <a
          className="hover:text-blue-600 transition-all cursor-pointer"
          href={journal.link}
          target="_blank"
        >
          <span className="text-xl">{journal.title}</span>
          <span>🔗</span>
        </a>
      </div>
      <div className="absolute top-3 right-3">
        <Heart
          onClick={() => {
            const arr = [...journalsFavorates];
            if (!isFavorate) {
              arr.push(journal);
            } else {
              arr.splice(arr.indexOf(journal), 1);
            }
            setJournalsFavorates(arr);
            setIsFavorate(!isFavorate);
          }}
          className={`cursor-pointer ${isFavorate ? "fill-red-500" : ""}`}
        />
      </div>
      <div className="w-full relative">
        <div className="mt-2 flex gap-3">
          <div className="bg-blue-200 p-1.5 rounded-md flex justify-center items-center">
            <IdCard className="text-blue-500 text-sm" />
          </div>
          <div>
            <p className="text-gray-400 text-sm">ISSN: </p>
            <span>{journal.issn}</span>
          </div>
          <div
            className={`absolute top-0 right-0 text-sm text-white p-1 rounded-md font-bold ${journal.trusted ? "bg-green-500" : "bg-red-500"}`}
          >
            {journal.trusted
              ? "Trusted APC From DOAJ"
              : "Untrusted APC From Open Alex"}
          </div>
        </div>
        <div className="mt-2 flex gap-3">
          <div className="bg-purple-200 p-1.5 rounded-md flex justify-center items-center">
            <BookCheck className="text-purple-500 text-sm" />
          </div>
          <div>
            <p className="text-gray-400 text-sm">Publisher Name: </p>
            <p>{journal.publisherName}</p>
          </div>
        </div>
        <div>
          <div className="text-sm mt-2 flex justify-between items-center">
            <div className="flex gap-3 items-center grow">
              <div className="bg-green-200 p-1.5 rounded-md flex justify-center items-center">
                <DollarSign className="text-green-500" />
              </div>
              <div className="grow">
                <p className="text-gray-400 text-sm">APC: </p>
                <div className="flex items-center justify-between w-full">
                  {journal.APCs.length > 0 ? (
                    journal.APCs.map((apc) => {
                      return (
                        <span className="w-full" key={uuidv4()}>
                          {apc.price}{" "}
                          <span className="text-green-500">{apc.currency}</span>
                        </span>
                      );
                    })
                  ) : (
                    <span className="text-green-500">No APC</span>
                  )}
                </div>
              </div>
            </div>
            {journal.trusted && (
              <div className="flex gap-3 items-center">
                <div className="bg-lime-200 p-1.5 rounded-md flex justify-center items-center">
                  <Percent className="text-lime-500" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Has Waiver</p>
                  <span>{journal.hasWaiver ? "Yes" : "No"}</span>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="mt-2 flex gap-3">
          <div className="bg-red-200 p-1.5 rounded-md flex justify-center items-center">
            <Star className="text-red-500" />
          </div>
          <div>
            <div>
              <p className="text-gray-400 text-sm">Quartile: </p>
            </div>
            <div>{journal.sjrQuartile}</div>
            <div>{journal.category}</div>
          </div>
        </div>
        <div className="mt-2 flex gap-3">
          <div className="bg-yellow-200 p-1.5 rounded-md flex justify-center items-center">
            <KeyRound className="text-yellow-500" />
          </div>
          <div>
            <div>
              <p className="text-gray-400 text-sm">Keywords: </p>
            </div>
            <div className="flex flex-wrap gap-1">
              {journal.keywords.map((t) => (
                <span
                  key={uuidv4()}
                  className="bg-yellow-200 p-1 rounded-xl text-black"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
        {journal.time && (
          <div className="mt-2 flex gap-3">
            <div className="bg-cyan-200 p-1.5 rounded-md flex justify-center items-center">
              <Clock className="text-cyan-500" />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Time To Publication: </p>
              <span>{journal.time} Weeks</span>
            </div>
          </div>
        )}
        <div className="mt-4">
          <button
            className="btn btn-dash"
            onClick={() => {
              setSelectedJournal(journal);
              navigate(`/journal/${journal.issn}`);
            }}
          >
            More
          </button>
        </div>
      </div>
    </div>
  );
});

export default JournalCard;
