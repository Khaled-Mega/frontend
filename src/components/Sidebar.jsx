import {
  Book,
  Heart,
  Home,
  MessageCirclePlus,
  Quote,
  SidebarClose,
  SidebarOpen,
} from "lucide-react";
import { useEffect } from "react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const [openSidebar, setOpenSidebar] = useState(false);
  const location = useLocation().pathname;
  const [selected, setSelected] = useState(
    location === "/" ? "Home" : location.slice(1),
  );
  useEffect(() => {
    setSelected(location === "/" ? "Home" : location.slice(1));
  }, [location]);
  return (
    <div
      className={`bg-base-100 z-50 flex flex-col gap-5 p-4 transition-all justify-between h-[calc(100vh-64px)] fixed md:sticky top-16 ${openSidebar ? "md:w-[200px] sm:w-[150px]" : "75px"}`}
    >
      <div>
        <div className={`w-full flex flex-row-reverse p-2`}>
          {!openSidebar ? (
            <SidebarOpen
              className="cursor-pointer"
              onClick={() => {
                setOpenSidebar(!openSidebar);
              }}
            />
          ) : (
            <SidebarClose
              className="cursor-pointer"
              onClick={() => {
                setOpenSidebar(!openSidebar);
              }}
            />
          )}
        </div>
        <div>
          <Link to={"/"}>
            <div
              className={`flex gap-2 items-center ${selected === "Home" && "bg-base-300"} p-2 cursor-pointer rounded-lg relative h-10`}
              onClick={() => setSelected("Home")}
            >
              <Home className="absolute left-2 top-2" />
              {openSidebar && <p className="ml-8">Home</p>}
            </div>
          </Link>
          <Link to={"/articles"}>
            <div
              className={`flex gap-2 items-center ${selected === "articles" && "bg-base-300"} p-2 cursor-pointer relative rounded-lg h-10`}
              onClick={() => setSelected("articles")}
            >
              <Book className="absolute left-2 top-2" />
              {openSidebar && <p className="ml-8">Articles</p>}
            </div>
          </Link>
          <Link to={"/citation"}>
            <div
              className={`flex gap-2 items-center ${selected === "citation" && "bg-base-300"} p-2 cursor-pointer relative rounded-lg h-10`}
              onClick={() => setSelected("citation")}
            >
              <Quote className="absolute left-2 top-2" />
              {openSidebar && <p className="ml-8">Citation</p>}
            </div>
          </Link>
          <Link to={"/Favorates"}>
            <div
              className={`flex gap-2 items-center ${selected === "Favorates" && "bg-base-300"} p-2 cursor-pointer relative rounded-lg h-10`}
              onClick={() => setSelected("Favorates")}
            >
              <Heart className="absolute left-2 top-2" />
              {openSidebar && <p className="ml-8">Favorates</p>}
            </div>
          </Link>
        </div>
      </div>
      <div>
        <Link to={"/Feedback"}>
          <div
            className={`flex gap-2 items-center ${selected === "Feedback" && "bg-base-300"} p-2 cursor-pointer rounded-lg relative h-10`}
            onClick={() => setSelected("Feedback")}
          >
            <MessageCirclePlus className="absolute left-2 top-2" />
            {openSidebar && <p className="ml-8">Feedback</p>}
          </div>
        </Link>
      </div>
    </div>
  );
}
export default Sidebar;
