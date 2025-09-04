import BlogCard from "@/components/BlogCard";
import Loading from "@/components/Loading";
import { getEvn } from "@/helpers/getEnv";
import { useFetch } from "@/hooks/useFetch";
import { motion } from "framer-motion";
import React from "react";

const Index = () => {
  const {
    data: blogData,
    loading,
    error,
  } = useFetch(`${getEvn("VITE_API_BASE_URL")}/blog/blogs`, {
    method: "get",
    credentials: "include",
  });

  if (loading) return <Loading />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-dark via-gray-900 to-brand-dark relative overflow-hidden pt-16">
      {/* Background ambient effects */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-amber/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-amber/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 p-6 md:p-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-brand-light via-brand-amber to-brand-light bg-clip-text text-transparent mb-4">
            Latest Blogs
          </h1>
          <p className="text-brand-light/70 text-lg md:text-xl max-w-2xl mx-auto">
            Discover amazing stories, insights, and knowledge from our community
          </p>
          <div className="mt-6 w-24 h-1 bg-gradient-to-r from-brand-amber to-yellow-300 mx-auto rounded-full"></div>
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
                  <span className="text-3xl">📝</span>
                </div>
                <h3 className="text-2xl font-bold text-brand-light mb-4">
                  No Blogs Found
                </h3>
                <p className="text-brand-light/60">
                  Be the first to share your story! Create a blog post and
                  inspire others.
                </p>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Index;
