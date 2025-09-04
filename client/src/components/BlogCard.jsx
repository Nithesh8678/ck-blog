import React from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "@/components/ui/badge";
import { useSelector } from "react-redux";
import { Avatar } from "./ui/avatar";
import { AvatarImage, AvatarFallback } from "@radix-ui/react-avatar";
import { FaRegCalendarAlt, FaRegClock, FaRegUser } from "react-icons/fa";
import { BiCategory } from "react-icons/bi";
import { motion } from "framer-motion";
import usericon from "@/assets/images/user.png";
import moment from "moment";
import { Link } from "react-router-dom";
import { RouteBlogDetails } from "@/helpers/RouteName";

const BlogCard = ({ props }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="group"
    >
      <Link to={RouteBlogDetails(props.category.slug, props.slug)}>
        <Card className="overflow-hidden bg-gradient-to-br from-brand-dark/95 to-gray-900/95 border border-brand-amber/20 backdrop-blur-md shadow-xl hover:shadow-2xl hover:shadow-brand-amber/20 transition-all duration-500 group-hover:border-brand-amber/40 relative">
          {/* Animated background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-brand-amber/5 via-transparent to-brand-amber/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

          {/* Ambient glow effects */}
          <div className="absolute -inset-px bg-gradient-to-r from-brand-amber/20 via-transparent to-brand-amber/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>

          <CardContent className="p-0 relative z-10">
            {/* Featured Image with overlay */}
            <div className="relative overflow-hidden">
              <motion.img
                src={props.featuredImage}
                alt={props.title}
                className="w-full h-48 md:h-56 object-cover transition-transform duration-700 group-hover:scale-110"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.7 }}
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500"></div>

              {/* Category badge */}
              <div className="absolute top-4 left-4">
                <Badge className="bg-brand-amber/90 text-brand-dark border-0 backdrop-blur-sm font-medium shadow-lg hover:bg-brand-amber transition-colors duration-300">
                  <BiCategory className="w-3 h-3 mr-1" />
                  {props.category.name}
                </Badge>
              </div>

              {/* Admin badge */}
              {props.author.role === "admin" && (
                <div className="absolute top-4 right-4">
                  <Badge className="bg-gradient-to-r from-purple-500 to-violet-600 text-white border-0 backdrop-blur-sm font-medium shadow-lg">
                    Admin
                  </Badge>
                </div>
              )}
            </div>

            <div className="p-6">
              {/* Author info */}
              <div className="flex items-center gap-3 mb-4">
                <div className="relative">
                  <Avatar className="w-10 h-10 border-2 border-brand-amber/30 group-hover:border-brand-amber transition-colors duration-300">
                    <AvatarImage
                      src={props.author.avatar || usericon}
                      className="object-cover"
                    />
                    <AvatarFallback className="bg-brand-amber/20 text-brand-amber font-medium">
                      {props.author.name?.charAt(0)?.toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute -inset-1 bg-gradient-to-r from-brand-amber to-yellow-300 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-sm"></div>
                </div>
                <div className="flex-1">
                  <p className="text-brand-light font-medium text-sm group-hover:text-brand-amber transition-colors duration-300">
                    {props.author.name}
                  </p>
                  <div className="flex items-center gap-1 text-brand-light/60 text-xs">
                    <FaRegCalendarAlt />
                    <span>
                      {moment(props.createdAt).format("MMM DD, YYYY")}
                    </span>
                  </div>
                </div>
              </div>

              {/* Title */}
              <div className="mb-4">
                <h2 className="text-xl md:text-2xl font-bold text-brand-light group-hover:text-white transition-colors duration-300 line-clamp-2 leading-tight">
                  {props.title}
                </h2>
              </div>

              {/* Reading time and stats */}
              <div className="flex items-center justify-between text-brand-light/60 text-xs">
                <div className="flex items-center gap-1">
                  <FaRegClock />
                  <span>5 min read</span>
                </div>
                <div className="flex items-center gap-4">
                  <motion.div
                    className="text-brand-amber opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={{ x: 10 }}
                    whileHover={{ x: 0 }}
                  >
                    Read more →
                  </motion.div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
};

export default BlogCard;
