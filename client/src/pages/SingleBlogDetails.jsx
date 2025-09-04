import Comment from "@/components/Comment";
import CommentCount from "@/components/CommentCount";
import CommentList from "@/components/CommentList";
import LikeCount from "@/components/LikeCount";
import Loading from "@/components/Loading";
import RelatedBlog from "@/components/RelatedBlog";
import { Avatar } from "@/components/ui/avatar";
import { getEvn } from "@/helpers/getEnv";
import { useFetch } from "@/hooks/useFetch";
import { AvatarImage } from "@radix-ui/react-avatar";
import { decode } from "entities";
import moment from "moment";
import React from "react";
import { useParams } from "react-router-dom";

const SingleBlogDetails = () => {
  const { blog, category } = useParams();

  const { data, loading, error } = useFetch(
    `${getEvn("VITE_API_BASE_URL")}/blog/get-blog/${blog}`,
    {
      method: "get",
      credentials: "include",
    },
    [blog, category]
  );

  if (loading) return <Loading />;
  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-dark via-gray-900 to-brand-dark relative overflow-hidden pt-16">
      {/* Background ambient effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-brand-amber/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-brand-amber/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 p-6 md:p-8">
        <div className="md:flex-nowrap flex-wrap flex justify-between gap-8 max-w-7xl mx-auto">
          {data && data.blog && (
            <>
              <div className="bg-white/5 backdrop-blur-sm border border-brand-amber/20 rounded-2xl md:w-[70%] w-full p-6 md:p-8">
                <h1 className="text-3xl md:text-4xl font-bold mb-6 text-brand-light">
                  {data.blog.title}
                </h1>
                <div className="flex justify-between items-center mb-6">
                  <div className="flex justify-between items-center gap-5">
                    <Avatar className="w-12 h-12 border-2 border-brand-amber/30">
                      <AvatarImage src={data.blog.author.avatar} />
                    </Avatar>
                    <div>
                      <p className="font-bold text-brand-light">
                        {data.blog.author.name}
                      </p>
                      <p className="text-brand-light/70 text-sm">
                        Date: {moment(data.blog.createdAt).format("DD-MM-YYYY")}
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center gap-5">
                    <LikeCount props={{ blogid: data.blog._id }} />
                    <CommentCount props={{ blogid: data.blog._id }} />
                  </div>
                </div>
                <div className="my-6">
                  <img
                    src={data.blog.featuredImage}
                    className="rounded-xl w-full object-cover"
                  />
                </div>
                <div
                  className="prose prose-invert max-w-none text-brand-light"
                  dangerouslySetInnerHTML={{
                    __html: decode(data.blog.blogContent) || "",
                  }}
                ></div>

                <div className="border-t border-brand-amber/30 mt-8 pt-6">
                  <Comment props={{ blogid: data.blog._id }} />
                </div>
              </div>
            </>
          )}
          <div className="bg-white/5 backdrop-blur-sm border border-brand-amber/20 rounded-2xl md:w-[30%] w-full p-6">
            <RelatedBlog props={{ category: category, currentBlog: blog }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleBlogDetails;
