import BlogCard from "@/components/BlogCard";
import Loading from "@/components/Loading";
import { getEvn } from "@/helpers/getEnv";
import { useFetch } from "@/hooks/useFetch";
import { motion } from "framer-motion";
import React from "react";
import { useParams } from "react-router-dom";
import { BiCategory } from "react-icons/bi";

const BlogByCategory = () => {
  const { category } = useParams();
  const {
    data: blogData,
    loading,
    error,
  } = useFetch(
    `${getEvn("VITE_API_BASE_URL")}/blog/get-blog-by-category/${category}`,
    {
      method: "get",
      credentials: "include",
    },
    [category]
  );

  if (loading) return <Loading />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-dark via-gray-900 to-brand-dark relative overflow-hidden pt-16">
      {/* Background ambient effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-brand-amber/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 left-1/3 w-80 h-80 bg-brand-amber/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 p-6 md:p-8">
        {/* Category Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-brand-amber/20 to-transparent rounded-2xl blur-xl opacity-50"></div>
            <div className="relative bg-white/5 backdrop-blur-sm border border-brand-amber/30 rounded-2xl p-8 max-w-4xl mx-auto">
              <div className="flex items-center justify-center gap-4 mb-6">
                <div className="p-3 bg-brand-amber/20 rounded-full">
                  <BiCategory className="text-3xl text-brand-amber" />
                </div>
                <div className="text-center">
                  <h1 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-brand-light via-brand-amber to-brand-light bg-clip-text text-transparent">
                    {blogData && blogData.categoryData?.name}
                  </h1>
                  <p className="text-brand-light/70 mt-2">
                    Explore posts in this category
                  </p>
                </div>
              </div>
              <div className="w-32 h-1 bg-gradient-to-r from-brand-amber to-yellow-300 mx-auto rounded-full"></div>
            </div>
          </div>
        </motion.div>

        {/* Blog Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8 md:gap-10 max-w-7xl mx-auto"
        >
          {blogData && blogData.blog.length > 0 ? (
            blogData.blog.map((blog, index) => (
              <motion.div
                key={blog._id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: "easeOut",
                }}
              >
                <BlogCard props={blog} />
              </motion.div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="col-span-full text-center py-20"
            >
              <div className="bg-white/5 backdrop-blur-sm border border-brand-amber/20 rounded-2xl p-12 max-w-md mx-auto">
                <div className="w-20 h-20 bg-brand-amber/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <BiCategory className="text-3xl text-brand-amber" />
                </div>
                <h3 className="text-2xl font-bold text-brand-light mb-4">
                  No Blogs in This Category
                </h3>
                <p className="text-brand-light/60">
                  This category is waiting for amazing content. Be the first to
                  contribute!
                </p>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default BlogByCategory;
