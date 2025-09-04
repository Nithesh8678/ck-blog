import React, { useState } from "react";
import logo from "@/assets/images/cklogo.png";
import { Button } from "./ui/button";
import { Link, useNavigate } from "react-router-dom";
import { MdLogin } from "react-icons/md";
import SearchBox from "./SearchBox";
import {
  RouteBlogAdd,
  RouteIndex,
  RouteProfile,
  RouteSignIn,
} from "@/helpers/RouteName";
import { useDispatch, useSelector } from "react-redux";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import usericon from "@/assets/images/user.png";

import { FaRegUser } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";
import { IoLogOutOutline, IoSearch } from "react-icons/io5";
import { removeUser } from "@/redux/user/user.slice";
import { showToast } from "@/helpers/showToast";
import { getEvn } from "@/helpers/getEnv";
import { IoMdSearch } from "react-icons/io";
import { AiOutlineMenu } from "react-icons/ai";
import { useSidebar } from "./ui/sidebar";

const Topbar = () => {
  const { toggleSidebar } = useSidebar();
  const [showSearch, setShowSearch] = useState(false);
  const dispath = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.user);

  const handleLogout = async () => {
    try {
      const response = await fetch(
        `${getEvn("VITE_API_BASE_URL")}/auth/logout`,
        {
          method: "get",
          credentials: "include",
        }
      );
      const data = await response.json();
      if (!response.ok) {
        return showToast("error", data.message);
      }
      dispath(removeUser());
      navigate(RouteIndex);
      showToast("success", data.message);
    } catch (error) {
      showToast("error", error.message);
    }
  };

  const toggleSearch = () => {
    setShowSearch(!showSearch);
  };

  return (
    <div className="flex justify-between items-center h-16 fixed w-full z-20 bg-gradient-to-r from-brand-dark via-gray-800 to-brand-dark backdrop-blur-md border-b border-brand-amber/30 shadow-xl px-4 md:px-6">
      {/* Ambient background effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-amber/5 to-transparent opacity-50"></div>
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-10 -left-10 w-20 h-20 bg-brand-amber/10 rounded-full blur-xl"></div>
        <div className="absolute -top-5 right-1/3 w-16 h-16 bg-brand-amber/5 rounded-full blur-lg"></div>
      </div>

      <div className="flex justify-center items-center gap-2 md:gap-4 relative z-10">
        <button
          onClick={toggleSidebar}
          className="md:hidden text-brand-light hover:text-brand-amber transition-all duration-300 p-2 rounded-lg hover:bg-white/10 backdrop-blur-sm"
          type="button"
        >
          <AiOutlineMenu size={20} />
        </button>
        <Link to={RouteIndex} className="group">
          <div className="relative">
            <div className="absolute -inset-2 bg-gradient-to-r from-brand-amber to-yellow-300 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-md"></div>
            <div className="relative">
              <img
                src={logo}
                className="w-10 h-10 md:w-16 md:h-auto object-contain"
                alt="Logo"
              />
            </div>
          </div>
        </Link>
      </div>
      <div className="hidden md:block w-[500px] max-w-[40vw] relative z-10">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-amber/10 to-transparent rounded-xl"></div>
          <SearchBox />
        </div>
      </div>

      {/* Mobile Search Overlay */}
      <div
        className={`md:hidden fixed inset-x-0 top-16 bg-gradient-to-b from-brand-dark/98 to-gray-800/98 backdrop-blur-lg border-b border-brand-amber/30 transition-all duration-300 z-30 ${
          showSearch
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="p-4">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-amber/10 to-transparent rounded-xl"></div>
            <SearchBox />
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 md:gap-4 relative z-10">
        <button
          onClick={toggleSearch}
          type="button"
          className="md:hidden block text-brand-light hover:text-brand-amber transition-all duration-300 p-2 rounded-lg hover:bg-white/10 backdrop-blur-sm"
        >
          <IoMdSearch size={20} />
        </button>

        {!user.isLoggedIn ? (
          <Button
            asChild
            className="rounded-full bg-gradient-to-r from-brand-amber to-yellow-300 text-brand-dark hover:from-brand-amber/90 hover:to-yellow-300/90 font-medium shadow-lg hover:shadow-xl hover:shadow-brand-amber/30 transition-all duration-300 border-0 backdrop-blur-sm text-sm md:text-base px-3 md:px-4 py-2"
          >
            <Link to={RouteSignIn} className="flex items-center gap-1 md:gap-2">
              <MdLogin size={16} className="md:hidden" />
              <MdLogin size={18} className="hidden md:block" />
              <span className="hidden sm:inline">Sign In</span>
            </Link>
          </Button>
        ) : (
          <div className="relative">
            <DropdownMenu>
              <DropdownMenuTrigger className="group">
                <div className="relative">
                  <div className="absolute -inset-1 bg-gradient-to-r from-brand-amber to-yellow-300 rounded-full opacity-0 group-hover:opacity-40 transition-opacity duration-300 blur-sm"></div>
                  <Avatar className="relative border-2 border-brand-amber/30 group-hover:border-brand-amber transition-all duration-300 w-8 h-8 md:w-10 md:h-10">
                    <AvatarImage src={user.user.avatar || usericon} />
                    <AvatarFallback className="bg-brand-amber/20 text-brand-amber text-xs md:text-sm">
                      {user.user.name?.charAt(0)?.toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="bg-gradient-to-b from-brand-dark to-gray-900 border border-brand-amber/30 backdrop-blur-md shadow-xl text-brand-light mr-4 md:mr-6 w-48 md:w-56"
                align="end"
                sideOffset={8}
              >
                <DropdownMenuLabel className="text-brand-light px-3 py-2">
                  <p className="font-medium text-sm md:text-base truncate">
                    {user.user.name}
                  </p>
                  <p className="text-xs md:text-sm text-brand-amber/80 truncate">
                    {user.user.email}
                  </p>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-brand-amber/20" />
                <DropdownMenuItem
                  asChild
                  className="cursor-pointer text-brand-light hover:bg-brand-amber/20 hover:text-brand-dark transition-all duration-200 focus:bg-brand-amber/20 focus:text-brand-dark px-3 py-2"
                >
                  <Link
                    to={RouteProfile}
                    className="flex items-center gap-3 text-sm md:text-base"
                  >
                    <FaRegUser size={14} />
                    Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem
                  asChild
                  className="cursor-pointer text-brand-light hover:bg-brand-amber/20 hover:text-brand-dark transition-all duration-200 focus:bg-brand-amber/20 focus:text-brand-dark px-3 py-2"
                >
                  <Link
                    to={RouteBlogAdd}
                    className="flex items-center gap-3 text-sm md:text-base"
                  >
                    <FaPlus size={14} />
                    Create Blog
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuSeparator className="bg-brand-amber/20" />

                <DropdownMenuItem
                  onClick={handleLogout}
                  className="cursor-pointer text-red-400 hover:bg-red-500/20 hover:text-red-300 transition-all duration-200 focus:bg-red-500/20 focus:text-red-300 px-3 py-2 text-sm md:text-base"
                >
                  <IoLogOutOutline size={16} />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}
      </div>
    </div>
  );
};

export default Topbar;
