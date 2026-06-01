import { Route, Routes, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

import Home from "./pages/Home";
import Articles from "./pages/Articles";
import Citation from "./pages/Citation";
import Feedback from "./pages/Feedback";

import ArticleDetails from "./components/ArticleDetails";
import JournalDetails from "./components/JournalDetails";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Favorates from "./pages/Favorates";

import { useJournalsStore } from "./store/useJournalsStore";
import { useThemeStore } from "./store/useThemeStore";
import { useArticlesStore } from "./store/useArticlesStore";
import { useFavoratesStore } from "./store/useFavoratesStore";
import { useAutoCompleteStore } from "./store/useAutoCompleteStore";
import { useFilterStore } from "./store/useFilterStore";

function App() {
  const { setJornals, page, status } = useJournalsStore();
  const { setArticles } = useArticlesStore();
  const { setShowMenu } = useAutoCompleteStore();
  const { theme } = useThemeStore();
  const { clearJournalsFilter, clearArticlesFilter } = useFilterStore();

  const { journalsFavorates, articlesFavorates } = useFavoratesStore();

  const location = useLocation().pathname;

  // infinite scroll (مصبوط)

  // useEffect(() => {
  //   const onScroll = () => {
  //     if (
  //       window.innerHeight + window.scrollY >=
  //         document.documentElement.scrollHeight - 5 &&
  //       !isLoading &&
  //       !status.endSearch
  //     ) {
  //       setPage((p) => p + 1);
  //     }
  //   };

  //   window.addEventListener("scroll", onScroll);
  //   return () => window.removeEventListener("scroll", onScroll);
  // }, []);

  // تحميل صفحات جديدة
  useEffect(() => {
    if (!status.endSearch && location === "/") {
      setJornals(page);
      clearArticlesFilter();
    }
    if (location === "/articles") {
      clearJournalsFilter();
      setArticles(page);
    }
    setShowMenu(false);
    document.title = location.replace("/", "") || "Home";
  }, [page, location]);

  // حفظ المفضلات في localStorage
  useEffect(() => {
    localStorage.setItem(
      "articlesFavorates",
      JSON.stringify(articlesFavorates),
    );
  }, [articlesFavorates]);

  useEffect(() => {
    localStorage.setItem(
      "journalsFavorates",
      JSON.stringify(journalsFavorates),
    );
  }, [journalsFavorates]);

  return (
    <div className="bg-base-200 min-h-screen flex flex-col" data-theme={theme}>
      <Header hideFilters={location === "/Favorates"} />
      <div className="flex grow max-w-screen relative">
        <Sidebar />
        <div className="grow bg-base-200 h-full w-[calc(100vw-150px)]">
          <div className="bg-base-200 flex flex-col pl-18 md:pl-0">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/journal/:issn" element={<JournalDetails />} />
              <Route path="/Favorates" element={<Favorates />} />
              <Route path="/articles" element={<Articles />} />
              <Route path="/articles/:title" element={<ArticleDetails />} />
              <Route path="/feedback" element={<Feedback />} />
              <Route path="/citation" element={<Citation />} />
            </Routes>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
