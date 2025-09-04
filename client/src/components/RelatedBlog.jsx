import { getEvn } from "@/helpers/getEnv";
import { RouteBlogDetails } from "@/helpers/RouteName";
import { useFetch } from "@/hooks/useFetch";
import { motion } from "framer-motion";
import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import Loading from "./Loading";

const RelatedBlog = ({ props }) => {
  const { data, loading, error } = useFetch(
    `${getEvn("VITE_API_BASE_URL")}/blog/get-related-blog/${props.category}/${
      props.currentBlog
    }`,
    {
      method: "get",
      credentials: "include",
    }
  );

  if (loading) return <Loading />;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-gradient-to-br from-brand-dark/50 to-gray-900/50 backdrop-blur-md border border-brand-amber/20 rounded-2xl p-6 md:p-8"
    >
      <div className="flex items-center gap-3 mb-8">
        <div className="w-1 h-8 bg-gradient-to-b from-brand-amber to-yellow-300 rounded-full"></div>
        <h2 className="text-2xl md:text-3xl font-bold text-brand-light">
          Related Blogs
        </h2>
      </div>

      <div className="space-y-6">
        {data && data.relatedBlog.length > 0 ? (
          data.relatedBlog.map((blog, index) => (
            <motion.div
              key={blog._id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link to={RouteBlogDetails(props.category, blog.slug)}>
                <div className="group flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-transparent hover:border-brand-amber/30 transition-all duration-300 hover:shadow-lg hover:shadow-brand-amber/10">
                  <div className="relative overflow-hidden rounded-lg flex-shrink-0">
                    <img
                      className="w-20 h-16 md:w-24 md:h-20 object-cover transition-transform duration-300 group-hover:scale-110"
                      src={blog.featuredImage}
                      alt={blog.title}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-brand-amber/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className="line-clamp-2 text-sm md:text-lg font-semibold text-brand-light group-hover:text-brand-amber transition-colors duration-300">
                      {blog.title}
                    </h4>
                    <p className="text-xs md:text-sm text-brand-light/60 mt-1">
                      Click to read more
                    </p>
                  </div>

                  <motion.div
                    className="text-brand-amber opacity-0 group-hover:opacity-100 transition-all duration-300"
                    whileHover={{ x: 5 }}
                  >
                    <FaArrowRight className="w-4 h-4" />
                  </motion.div>
                </div>
              </Link>
            </motion.div>
          ))
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center py-12"
          >
            <div className="w-16 h-16 bg-brand-amber/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📖</span>
            </div>
            <h3 className="text-lg font-semibold text-brand-light mb-2">
              No Related Blogs
            </h3>
            <p className="text-brand-light/60 text-sm">
              Explore other categories to discover more content!
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default RelatedBlog;
