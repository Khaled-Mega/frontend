import { useState } from "react";
import { useFeedbackStore } from "../store/useFeedbackStore.js";
import { useRef } from "react";
import { useEffect } from "react";
import { v4 as uuid } from "uuid";

function Feedback() {
  const { message, setMessage, createFeedback } = useFeedbackStore();
  const [messageState, setMessageState] = useState(message);
  const debounceRef = useRef(null);

  // debounce قصير → تحديث store
  useEffect(() => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setMessage(messageState);
    }, 100);

    return () => clearTimeout(debounceRef.current);
  }, [messageState]);

  return (
    <div className="container mx-auto max-w-7xl py-4 px-2">
      <div className="flex flex-col gap-4">
        <div>
          <label>
            <p className="mb-1 text-sm">Feedback Title</p>
            <input
              type="text"
              className="input input-sm"
              value={messageState.messageTitle}
              placeholder="Feedback Title"
              onChange={(e) =>
                setMessageState({
                  ...messageState,
                  messageTitle: e.target.value,
                })
              }
            />
          </label>
        </div>
        <div>
          <p className="mb-1 text-sm">Section: </p>
          <select
            className="select select-sm"
            value={messageState.section}
            onChange={(e) =>
              setMessageState({ ...messageState, section: e.target.value })
            }
          >
            <option value="Journals">Journals 📖</option>
            <option value="Articles">Articles 📃</option>
            <option value="Citation">Citation 📊</option>
            <option value="Favorates">Favorates ❤️</option>
          </select>
        </div>
        <div>
          <p className="mb-1 text-sm">Your Rate: </p>
          <select
            className="select select-sm"
            value={messageState.rate}
            onChange={(e) =>
              setMessageState({ ...messageState, rate: e.target.value })
            }
          >
            <option value="Excelent">Excelent🟢</option>
            <option value="Medium">Medium 🟡</option>
            <option value="Bad">Bad 🟠</option>
            <option value="Very Bad">Very Bad 🔴</option>
          </select>
        </div>
        <div>
          <label>
            <p className="mb-1 text-sm">Feedback Content</p>
            <textarea
              name="content"
              value={messageState.messageContent}
              onChange={(e) =>
                setMessageState({
                  ...messageState,
                  messageContent: e.target.value,
                })
              }
              className="textarea w-full h-80 max-h-80 resize max-w-4xl md:min-w-2xl"
            ></textarea>
          </label>
        </div>
        <div>
          <button
            className="btn btn-info text-white font-bold"
            onClick={() => {
              createFeedback({ ...message, id: uuid() });
              setMessageState({
                messageTitle: "",
                rate: "Excelent",
                messageContent: "",
              });
            }}
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}

export default Feedback;
