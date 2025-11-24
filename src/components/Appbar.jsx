// React Icons
import { IoMdMenu } from "react-icons/io";

const AppBar = ({ onMenuClick }) => {
  return (
    <div className="h-16 bg-white shadow-sm fixed top-0 left-0 lg:left-[155px] w-full lg:w-[90%] z-40 flex items-center justify-between px-4 md:px-8 py-4">
      <div className="flex items-center gap-4">
        {/* Menu icon - visible on mobile and tablet */}
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg hover:bg-gray-100 hover:cursor-pointer transition-colors"
          aria-label="Toggle menu"
        >
          <IoMdMenu className="text-black text-[25px]" />
        </button>
        <p className="text-[16px] font-bold">Printful CRUD</p>
      </div>
    </div>
  );
};

export default AppBar;
