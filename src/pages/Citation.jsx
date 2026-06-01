import { useEffect, useRef, useState } from "react";
import CitationForm from "../components/CitationForm";
import PageTitle from "../components/PageTitle";
import { useCitationStore } from "../store/useCitationStore";
import LiveView from "../components/LiveView";
import { Loader } from "lucide-react";
function Citation() {
  const { citationInfo, setCitationInfo, isLoading } = useCitationStore();
  const [localCitation, setLocalCitation] = useState(citationInfo);
  const debounceRef = useRef(null);
  // debounce قصير → تحديث store
  useEffect(() => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setCitationInfo(localCitation);
    }, 200);

    return () => clearTimeout(debounceRef.current);
  }, [localCitation]);
  return (
    <div className="py-4 px-2  min-h-[calc(100vh-64px)] w-full">
      {isLoading && (
        <div className="hero-overlay absolute z-50 top-0 left-0 flex justify-center items-center">
          <Loader className="size-10 animate-spin" />
        </div>
      )}
      <PageTitle
        title={"Citation Generator"}
        description={"Generate APA, RIS citations instantly"}
      />
      <div className="md:flex gap-4 max-w-full px-2">
        <LiveView />
        <CitationForm
          localCitation={localCitation}
          setLocalCitation={setLocalCitation}
        />
      </div>
    </div>
  );
}

export default Citation;
