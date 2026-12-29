import Feed from "./components/Feed";
import { Route, Routes } from "react-router-dom";
import { SignedIn, SignedOut, SignIn, UserButton } from "@clerk/clerk-react";
import CreatePage from "./pages/CreatePage";
import { Link } from "react-router-dom"; // Correct import
import Comments from "./pages/Comments";
import Activity from "./pages/Activity";
import Update from "./pages/Update";
import { Plus, MessageCircleQuestion } from "lucide-react";

function App() {
  return (
    <div className="bg-black text-white ">
      <SignedOut>
        <div className="flex items-center justify-center min-h-screen">
          <SignIn />
        </div>
      </SignedOut>
      <SignedIn>
        <div className="fixed top-0 left-0 z-50 w-full px-4 pt-3">
          <div className="max-w-[1200px] mx-auto">
            <div
              className="flex items-center justify-between px-5 py-3
      rounded-2xl border border-white/10
      bg-[#090d18]/90 backdrop-blur-xl
      shadow-[0_8px_40px_rgba(1,141,200,0.15)]"
            >
              {/* Logo */}
              <Link to="/" className="flex items-center gap-2 group">
                <img
                  src="/logo.png"
                  alt="Askify"
                  className="w-9 h-9 object-contain
          transition-transform duration-300
          group-hover:scale-110"
                />

                <span
                  className="font-extrabold text-2xl tracking-tight
          bg-gradient-to-r from-[#00c6ff] to-[#7b61ff]
          bg-clip-text text-transparent"
                >
                  askify
                </span>
              </Link>

              {/* Navigation Links */}
              <div className="flex items-center gap-2">
                <Link
                  to="/create"
                  className="flex items-center gap-2 px-4 py-2.5
          rounded-xl text-gray-300
          hover:text-white hover:bg-white/10
          transition-all duration-300 hover:scale-105"
                >
                  <Plus size={20} />
                  <span className="hidden sm:inline text-sm font-semibold">
                    Create
                  </span>
                </Link>

                <Link
                  to="/activity"
                  className="flex items-center gap-2 px-4 py-2.5
          rounded-xl text-gray-300
          hover:text-white hover:bg-white/10
          transition-all duration-300 hover:scale-105"
                >
                  <MessageCircleQuestion size={20} />
                  <span className="hidden sm:inline text-sm font-semibold">
                    Activity
                  </span>
                </Link>

                {/* User Profile */}
                <div className="ml-2 pl-3 border-l border-white/10">
                  <UserButton />
                </div>
              </div>
            </div>
          </div>
        </div>

        <Routes>
          <Route path="/" element={<Feed />} />
          <Route path="/update" element={<Update />} />
          <Route path="/activity" element={<Activity />} />
          <Route path="/create" element={<CreatePage />} />
          <Route path="/comments" element={<Comments />} />
        </Routes>
      </SignedIn>
    </div>
  );
}

export default App;
