import { getEvn } from "@/helpers/getEnv";
import { useFetch } from "@/hooks/useFetch";
import React from "react";
import { FaRegComment } from "react-icons/fa";
const CommentCount = ({ props }) => {
  const { data, loading, error } = useFetch(
    `${getEvn("VITE_API_BASE_URL")}/comment/get-count/${props.blogid}`,
    {
      method: "get",
      credentials: "include",
    }
  );

  return (
    <button
      type="button"
      className="flex justify-between items-center gap-2 text-brand-light hover:text-brand-amber transition-colors duration-300 p-2 rounded-lg hover:bg-white/10"
    >
      <FaRegComment className="text-lg" />
      <span className="font-medium">{data && data.commentCount}</span>
    </button>
  );
};

export default CommentCount;
