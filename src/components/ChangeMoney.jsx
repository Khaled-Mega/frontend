import { useEffect, useState } from "react";
function ChangeMoney() {
  const [currancy, setCurrancy] = useState({
    from: "USD",
    to: "EUR",
    quantity: "",
  });
  const [currancyResult, setCurrancyResult] = useState({});
  const calculateCurrancy = () => {
    return (
      (currancyResult[currancy.to] / currancyResult[currancy.from]) *
      currancy.quantity
    );
  };
  const fetchCurrancy = async () => {
    try {
      const response = await fetch(
        `https://v6.exchangerate-api.com/v6/71a45d242cb1b5140f63fa1a/latest/USD`,
      );

      const data = await response.json();
      setCurrancyResult(data.conversion_rates);
    } catch (error) {
      console.log("Error fetching currency data:", error);
    }
  };
  useEffect(() => {
    fetchCurrancy();
  }, []);
  return (
    <div>
      <div className="flex flex-col gap-3 w-full md:min-w-2xs">
        <h2 className="font-bold text-xl">Currancy</h2>
        <div>
          <p className="mb-2 text-sm">Quantity:</p>
          <input
            type="number"
            placeholder="Quantitiy"
            className="input input-sm w-full"
            value={currancy.quantity}
            min={1}
            onChange={(e) =>
              setCurrancy({
                ...currancy,
                quantity: e.target.value,
              })
            }
          />
        </div>
        <div>
          <p className="mb-2 text-sm">From:</p>
          <select
            type="text"
            placeholder="From"
            className="input input-sm w-full"
            value={currancy.from}
            onChange={(e) =>
              setCurrancy({
                ...currancy,
                from: e.target.value,
              })
            }
          >
            {Object.keys(currancyResult).map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <p className="mb-2 text-sm">To:</p>
          <select
            type="text"
            placeholder="To"
            className="input input-sm w-full"
            value={currancy.to}
            onChange={(e) =>
              setCurrancy({
                ...currancy,
                to: e.target.value,
              })
            }
          >
            {Object.keys(currancyResult).map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <button
            className="btn w-full btn-info text-white mt-2 font-bold"
            onClick={() => calculateCurrancy()}
          >
            Convert
          </button>
        </div>
        <div>
          <p>Total Result: {calculateCurrancy().toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
}

export default ChangeMoney;
