import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Link } from "react-router-dom";
import logo from "@/assets/images/cklogo.png";
import { IoHomeOutline } from "react-icons/io5";
import { BiCategoryAlt } from "react-icons/bi";
import { GrBlog } from "react-icons/gr";
import { FaRegComments } from "react-icons/fa6";
import { LuUsers } from "react-icons/lu";
import { GoDot } from "react-icons/go";
import {
  RouteBlog,
  RouteBlogByCategory,
  RouteCategoryDetails,
  RouteCommentDetails,
  RouteIndex,
  RouteUser,
} from "@/helpers/RouteName";
import { useFetch } from "@/hooks/useFetch";
import { getEvn } from "@/helpers/getEnv";
import { useSelector } from "react-redux";

const AppSidebar = () => {
  const user = useSelector((state) => state.user);
  const { data: categoryData } = useFetch(
    `${getEvn("VITE_API_BASE_URL")}/category/all-category`,
    {
      method: "get",
      credentials: "include",
    }
  );

  return (
    <Sidebar className="border-r-0">
      <SidebarHeader className="bg-gradient-to-br from-brand-dark via-gray-800 to-brand-dark border-none shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-amber/10 to-transparent opacity-50"></div>
        <div className="relative z-10 flex items-center justify-center py-6">
          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-r from-brand-amber to-yellow-300 rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-300 blur-md"></div>
            <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-xl">
              <img src={logo} className="w-16" />
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-amber to-transparent"></div>
      </SidebarHeader>

      <SidebarContent className="bg-gradient-to-b from-brand-dark to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 -left-20 w-40 h-40 bg-brand-amber rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 -right-20 w-40 h-40 bg-brand-amber rounded-full blur-3xl"></div>
        </div>

        {/* Scrollable content wrapper */}
        <div className="h-full overflow-y-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-brand-amber/30 hover:scrollbar-thumb-brand-amber/50 px-4 py-6">
          <SidebarGroup className="relative z-10">
            <div className="mb-6">
              <div className="text-brand-amber text-xs font-semibold tracking-wider uppercase mb-3 flex items-center">
                <div className="w-2 h-2 bg-brand-amber rounded-full mr-2 animate-pulse"></div>
                Navigation
              </div>
            </div>
            <SidebarMenu className="space-y-3">
              <SidebarMenuItem className="group">
                <SidebarMenuButton
                  variant="outline"
                  className="bg-transparent border-brand-amber/30 hover:border-brand-amber text-brand-light hover:text-brand-dark backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:shadow-brand-amber/20"
                >
                  <IoHomeOutline className="text-lg" />
                  <Link to={RouteIndex} className="w-full font-medium">
                    Home
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              {user && user.isLoggedIn ? (
                <>
                  <SidebarMenuItem className="group">
                    <SidebarMenuButton
                      variant="outline"
                      className="bg-transparent border-brand-amber/30 hover:border-brand-amber text-brand-light hover:text-brand-dark backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:shadow-brand-amber/20"
                    >
                      <GrBlog className="text-lg" />
                      <Link to={RouteBlog} className="w-full font-medium">
                        Blogs
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem className="group">
                    <SidebarMenuButton
                      variant="outline"
                      className="bg-transparent border-brand-amber/30 hover:border-brand-amber text-brand-light hover:text-brand-dark backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:shadow-brand-amber/20"
                    >
                      <FaRegComments className="text-lg" />
                      <Link
                        to={RouteCommentDetails}
                        className="w-full font-medium"
                      >
                        Comments
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </>
              ) : (
                <></>
              )}
              {user && user.isLoggedIn && user.user.role === "admin" ? (
                <>
                  <SidebarMenuItem className="group">
                    <SidebarMenuButton
                      variant="outline"
                      className="bg-transparent border-brand-amber/30 hover:border-brand-amber text-brand-light hover:text-brand-dark backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:shadow-brand-amber/20"
                    >
                      <BiCategoryAlt className="text-lg" />
                      <Link
                        to={RouteCategoryDetails}
                        className="w-full font-medium"
                      >
                        Categories
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem className="group">
                    <SidebarMenuButton
                      variant="outline"
                      className="bg-transparent border-brand-amber/30 hover:border-brand-amber text-brand-light hover:text-brand-dark backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:shadow-brand-amber/20"
                    >
                      <LuUsers className="text-lg" />
                      <Link to={RouteUser} className="w-full font-medium">
                        Users
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </>
              ) : (
                <></>
              )}
            </SidebarMenu>
          </SidebarGroup>

          <SidebarGroup className="relative z-10 px-4 mt-8 pb-6">
            <div className="mb-6">
              <div className="text-brand-amber text-xs font-semibold tracking-wider uppercase mb-3 flex items-center">
                <div className="w-2 h-2 bg-gradient-to-r from-brand-amber to-yellow-300 rounded-full mr-2 animate-pulse"></div>
                Categories
                <div className="flex-1 h-px bg-gradient-to-r from-brand-amber/30 to-transparent ml-3"></div>
              </div>
            </div>
            <SidebarMenu className="space-y-2">
              {categoryData &&
                categoryData.category.length > 0 &&
                categoryData.category.map((category, index) => (
                  <SidebarMenuItem key={category._id} className="group">
                    <SidebarMenuButton
                      variant="outline"
                      className="bg-gradient-to-r from-transparent to-brand-amber/5 border-brand-amber/20 hover:border-brand-amber/60 text-brand-light/80 hover:text-brand-dark backdrop-blur-sm transition-all duration-300 hover:shadow-md hover:shadow-brand-amber/10 text-sm"
                    >
                      <div className="relative">
                        <GoDot className="text-brand-amber" />
                        <div className="absolute inset-0 bg-brand-amber rounded-full opacity-0 group-hover:opacity-20 animate-ping"></div>
                      </div>
                      <Link
                        to={RouteBlogByCategory(category.slug)}
                        className="w-full font-medium capitalize"
                      >
                        {category.name}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
            </SidebarMenu>
          </SidebarGroup>
        </div>
      </SidebarContent>
    </Sidebar>
  );
};

export default AppSidebar;
