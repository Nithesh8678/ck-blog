import { getEvn } from "@/helpers/getEnv";
import { useFetch } from "@/hooks/useFetch";

import React from "react";
import { Avatar } from "./ui/avatar";
import { AvatarImage } from "@radix-ui/react-avatar";
import usericon from "@/assets/images/user.png";
import moment from "moment";
import { useSelector } from "react-redux";
const CommentList = ({ props }) => {
  const user = useSelector((state) => state.user);
  const { data, loading, error } = useFetch(
    `${getEvn("VITE_API_BASE_URL")}/comment/get/${props.blogid}`,
    {
      method: "get",
      credentials: "include",
    }
  );

  if (loading) return <div>Loading...</div>;
  return (
    <div>
      <h4 className="text-2xl font-bold text-brand-light">
        {props.newComment ? (
          <span className="me-2"> {data && data.comments.length + 1}</span>
        ) : (
          <span className="me-2">{data && data.comments.length}</span>
        )}
        Comments
      </h4>
      <div className="mt-5 space-y-4">
        {props.newComment && (
          <div className="flex gap-3 p-4 bg-white/5 rounded-xl border border-brand-amber/20">
            <Avatar className="w-10 h-10 border-2 border-brand-amber/30">
              <AvatarImage src={user?.user?.avatar || usericon} />
            </Avatar>

            <div className="flex-1">
              <p className="font-bold text-brand-light">{user?.user.name}</p>
              <p className="text-brand-light/60 text-sm">
                {moment(props.newComment?.createdAt).format("DD-MM-YYYY")}
              </p>
              <div className="pt-3 text-brand-light">
                {props.newComment?.comment}
              </div>
            </div>
          </div>
        )}

        {data &&
          data.comments.length > 0 &&
          data.comments.map((comment) => {
            return (
              <div
                key={comment._id}
                className="flex gap-3 p-4 bg-white/5 rounded-xl border border-brand-amber/10 hover:border-brand-amber/30 transition-colors duration-300"
              >
                <Avatar className="w-10 h-10 border-2 border-brand-amber/30">
                  <AvatarImage src={comment?.user.avatar || usericon} />
                </Avatar>

                <div className="flex-1">
                  <p className="font-bold text-brand-light">
                    {comment?.user.name}
                  </p>
                  <p className="text-brand-light/60 text-sm">
                    {moment(comment?.createdAt).format("DD-MM-YYYY")}
                  </p>
                  <div className="pt-3 text-brand-light leading-relaxed">
                    {comment?.comment}
                  </div>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default CommentList;
