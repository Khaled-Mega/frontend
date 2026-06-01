import toast from "react-hot-toast";
import { make } from "../lib/generateAPA.js";
import { useCitationStore } from "../store/useCitationStore";
import { Copy, Download } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

function LiveView() {
  const { citationInfo, citeArticle } = useCitationStore();
  const authorsName = make(citationInfo.authors);
  const requiredFields = ["title", "journalName", "year", "doi"];
  const allFields = [
    ...requiredFields,
    "volume",
    "issue",
    "startPage",
    "endPage",
    "authors",
  ];
  const isCitationInfoEmpty = allFields.every((field) => !citationInfo[field]);

  const a = requiredFields.filter((field) => !citationInfo[field]);

  const [completedFields, setCompletedFields] = useState();
  useEffect(() => {
    setCompletedFields(requiredFields.filter((field) => !citationInfo[field]));
  }, [citationInfo]);

  const ref = useRef(null);

  return (
    <div className="bg-base-100 sm:w-full md:min-w-xs md:w-xs p-4 relative h-fit">
      <p className="mb-2">Live APA</p>
      <div className="bg-base-300 p-2 rounded">
        {isCitationInfoEmpty ? (
          "Lastname, A. A. (Year). Title of the article. Journal Name, Volume(Issue), StartPage–EndPage. https://doi.org/xxxxx"
        ) : (
          <div className="break-words" ref={ref}>
            <span>{authorsName} </span>
            <span>{citationInfo.year && `(${citationInfo.year})`} </span>
            <span>{citationInfo.title} </span>
            <i>{citationInfo.journalName} </i>
            <i>{citationInfo.volume} </i>
            <span>{citationInfo.issue && `(${citationInfo.issue})`} </span>
            <span>
              {citationInfo.startPage}
              {citationInfo.endPage && `–${citationInfo.endPage}. `}
            </span>
            <span>{citationInfo.doi}</span>
          </div>
        )}
      </div>
      <div className="flex gap-3 flex-wrap">
        <button
          className="btn btn-primary btn-sm mt-3 text-white font-bold"
          onClick={() => {
            if (completedFields.length > 0) {
              toast.error(
                `${completedFields.join(", ")} ${completedFields.length > 1 ? "Are" : "Is"} Required`,
              );
              return;
            }
            navigator.clipboard.writeText(ref.current.innerText);
            toast.success("APA copied to clipboard!");
          }}
        >
          <Copy />
          <span>copy</span>
        </button>
        <button
          className="btn btn-success btn-sm mt-3 text-white font-bold"
          onClick={() => {
            if (completedFields.length > 0) {
              toast.error(
                `${completedFields.join(", ")} ${completedFields.length > 1 ? "Are" : "Is"} Required`,
              );
              return;
            }
            citeArticle(citationInfo);
          }}
        >
          <Download />
          <span>Download Ris</span>
        </button>
      </div>
    </div>
  );
}

export default LiveView;
//Lastname, A. A. (Year). Title of the article. Journal Name, Volume(Issue), StartPage–EndPage. https://doi.org/xxxxx
//Smith, J. A. (2023). Advances in machine learning for medical diagnosis. Journal of Medical Systems, 47(2), 115–128. https://doi.org/10.1000/jms.2023.001
//Lastname, A. A., & Lastname, B. B. (Year). Title of the article. Journal Name, Volume(Issue), StartPage–EndPage. https://doi.org/xxxxx
//Smith, J. A., & Brown, L. M. (2022). Deep learning approaches for image recognition. Computer Vision Journal, 15(4), 201–219. https://doi.org/10.1000/cvj.2022.015
//Lastname, A. A., Lastname, B. B., & Lastname, C. C. (Year). Title of the article. Journal Name, Volume(Issue), StartPage–EndPage. https://doi.org/xxxxx
//Smith, J. A., Brown, L. M., & Taylor, R. K. (2021). Neural networks in autonomous vehicles. AI Research Journal, 9(1), 33–52. https://doi.org/10.1000/airj.2021.009
//Lastname, A. A., Lastname, B. B., Lastname, C. C., Lastname, D. D., Lastname, E. E., Lastname, F. F., Lastname, G. G., Lastname, H. H., Lastname, I. I., Lastname, J. J., Lastname, K. K., Lastname, L. L., Lastname, M. M., Lastname, N. N., Lastname, O. O., Lastname, P. P., Lastname, Q. Q., Lastname, R. R., Lastname, S. S., ... Lastname, Z. Z. (Year). Title of the article. Journal Name, Volume(Issue), StartPage–EndPage. https://doi.org/xxxxx
//Smith, J. A., Brown, L. M., Taylor, R. K., Wilson, D. P., Anderson, T. R., Thomas, S. L., Jackson, P. Q., White, G. H., Harris, E. J., Martin, F. K., Thompson, R. L., Garcia, M. N., Martinez, J. O., Robinson, L. P., Clark, H. S., Rodriguez, A. T., Lewis, D. V., Lee, C. W., Walker, B. X., ... Young, Z. A. (2024). Large-scale neural models for scientific discovery. International Journal of AI Research, 18(3), 210–245. https://doi.org/10.1000/ijair.2024.018
//Lastname, A. A. (Year). Title of the article. Journal Name, Volume, StartPage–EndPage. https://doi.org/xxxxx
