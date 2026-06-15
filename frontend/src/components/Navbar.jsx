import { Link } from "react-router-dom";
import { Link2 } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="border-b border-slate-800 bg-slate-900">
      <div className="
        max-w-6xl
        mx-auto
        px-6
        py-4
        flex
        items-center
        justify-between
      ">
        <Link
          to="/"
          className="flex items-center gap-2"
        >
          <Link2 size={22} />

          <span className="
            text-xl
            font-bold
          ">
            TinyLink
          </span>
        </Link>

        <div className="flex gap-4">
          <Link
            to="/"
            className="text-slate-300 hover:text-white"
          >
            Home
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;