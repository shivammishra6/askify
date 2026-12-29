import React, { useState } from "react";
import { motion } from "framer-motion";
import { ThumbsUp, ThumbsDown, MessageSquare, Pen, Trash2 } from "lucide-react";
import { useQuestionStore } from "../store/question";
import { useNavigate } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";

const Post = ({ question }) => {
  const navigate = useNavigate();
  const { user } = useUser();

  const { updateQuestion } = useQuestionStore();

  const [likes, setLikes] = useState(question.likes);
  const [dislikes, setDislikes] = useState(question.dislikes);
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);

  const { deleteQuestion } = useQuestionStore();

  const handleDelete = async () => {
    const { success } = await deleteQuestion(question._id);
    if (!success) {
      console.log("not deleted");
    } else {
      console.log("deleted");
    }
  };

  const handleCommentClick = () => {
    navigate("/comments", { state: { questionId: question._id } });
  };

  const handleUpdate = () => {
    navigate("/update", { state: { question: question } });
  };

  const handleLike = () => {
    setLikes((prev) => (liked ? prev - 1 : prev + 1));
    if (disliked) {
      setDislikes((prev) => prev - 1);
      setDisliked(false);
    }
    setLiked(!liked);
  };

  const handleDislike = () => {
    setDislikes((prev) => (disliked ? prev - 1 : prev + 1));
    if (liked) {
      setLikes((prev) => prev - 1);
      setLiked(false);
    }
    setDisliked(!disliked);
  };

  const updateLikes = async () => {
    handleLike();
    const updated = {
      ...question,
      likes: liked ? likes - 1 : likes + 1,
      dislikes: disliked ? dislikes - 1 : dislikes,
    };
    updateQuestion(question._id, updated);
  };

  const updateDislikes = async () => {
    handleDislike();
    const updated = {
      ...question,
      likes: liked ? likes - 1 : likes,
      dislikes: disliked ? dislikes - 1 : dislikes + 1,
    };
    updateQuestion(question._id, updated);
  };

  return (
    <div
      className="mb-4 min-w-[300px] rounded-xl
  border border-white/10 bg-[#111827]
  p-4 hover:border-blue-500/30
  transition-all duration-200"
    >
      {/* User */}
      <div className="flex items-center gap-2 mb-3">
        <div
          className="w-7 h-7 rounded-full
      bg-gradient-to-br from-cyan-500 to-blue-600
      flex items-center justify-center
      text-white text-xs font-bold uppercase"
        >
          {question.username?.charAt(0)}
        </div>

        <p className="text-xs font-medium text-gray-400">{question.username}</p>
      </div>

      {/* Question */}
      <p
        className="text-base font-semibold text-gray-100
    leading-relaxed mb-4"
      >
        {question.question}
      </p>

      {/* Actions */}
      <div
        className="flex items-center gap-2
    border-t border-white/10 pt-3"
      >
        <motion.button
          onClick={updateLikes}
          whileTap={{ scale: 0.85 }}
          className={`px-3 py-1.5 rounded-lg flex items-center
        gap-1.5 text-xs font-medium transition-all ${
          liked
            ? "bg-blue-500/20 text-blue-400"
            : "bg-white/5 text-gray-400 hover:text-blue-400"
        }`}
        >
          <ThumbsUp size={14} />
          {likes}
        </motion.button>

        <motion.button
          onClick={updateDislikes}
          whileTap={{ scale: 0.85 }}
          className={`px-3 py-1.5 rounded-lg flex items-center
        gap-1.5 text-xs font-medium transition-all ${
          disliked
            ? "bg-red-500/20 text-red-400"
            : "bg-white/5 text-gray-400 hover:text-red-400"
        }`}
        >
          <ThumbsDown size={14} />
          {dislikes}
        </motion.button>

        <motion.button
          onClick={handleCommentClick}
          whileTap={{ scale: 0.9 }}
          className="px-3 py-1.5 rounded-lg flex items-center
        gap-1.5 text-xs font-semibold
        bg-blue-500/10 text-blue-400
        hover:bg-blue-500/20 transition-all"
        >
          <MessageSquare size={14} />
          Answer
        </motion.button>

        {question.userId === user.id && (
          <div className="flex items-center gap-2 ml-auto">
            <button
              onClick={handleUpdate}
              className="p-1.5 rounded-lg text-gray-400
            hover:bg-amber-500/10 hover:text-amber-400"
            >
              <Pen size={15} />
            </button>

            <button
              onClick={handleDelete}
              className="p-1.5 rounded-lg text-gray-400
            hover:bg-red-500/10 hover:text-red-400"
            >
              <Trash2 size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Post;
