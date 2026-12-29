import React, { useEffect, useState } from "react";
import { useCommentStore, useQuestionStore } from "../store/question";
import { useLocation } from "react-router-dom";
import { Send, AlertCircle } from "lucide-react";
import { useUser } from "@clerk/clerk-react";

const Comments = () => {
  const { user } = useUser();
  const location = useLocation();
  const { questionId } = location.state || {};
  const { fetchQuestions, questions } = useQuestionStore();
  const { fetchComments, comments } = useCommentStore();
  const [submitted, setSubmitted] = useState(false);
  const { createComment } = useCommentStore();

  const [newComment, setNewComment] = useState({
    qid: questionId,
    username: user.fullName,
    comment: "",
    userId: user.id,
  });

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [location.pathname]);

  useEffect(() => {
    fetchQuestions();
  }, [fetchQuestions]);

  useEffect(() => {
    fetchComments(newComment.qid);
  }, [fetchComments]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true); // Trigger validation

    if (!newComment.comment.trim()) return; // Prevent empty submissions

    const { success, message } = await createComment(newComment);

    console.log("Success:", success);
    console.log("Message:", message);

    if (success) {
      setNewComment({ ...newComment, comment: "" });
      setSubmitted(false); // Reset validation after successful submission
    }
  };

  return (
    <div className="min-h-screen bg-[#090d18] px-4 py-20 pt-30">
      <div className="max-w-[750px] mx-auto">
        {/* Question Section */}
        {questions
          .filter((question) => question._id === questionId)
          .map((question) => (
            <div
              key={question._id}
              className="mb-8 p-6 sm:p-8 rounded-2xl
            bg-[#111827] border border-white/10
            shadow-xl shadow-black/20"
            >
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-11 h-11 rounded-full
              bg-gradient-to-br from-cyan-500 to-blue-600
              flex items-center justify-center
              text-white font-bold text-lg"
                >
                  {question.username?.charAt(0)}
                </div>

                <div>
                  <p className="text-white font-semibold">
                    {question.username}
                  </p>
                  <p className="text-xs text-gray-500">Question</p>
                </div>
              </div>

              <h1
                className="text-xl sm:text-2xl font-bold
            text-white leading-relaxed"
              >
                {question.question}
              </h1>
            </div>
          ))}

        {/* Answer Input */}
        <div
          className="p-6 rounded-2xl bg-[#111827]
      border border-white/10 shadow-lg"
        >
          <h2 className="text-lg font-bold text-white mb-4">
            Write your answer
          </h2>

          <input
            type="text"
            value={newComment.comment}
            onChange={(e) =>
              setNewComment({ ...newComment, comment: e.target.value })
            }
            placeholder="Share your thoughts..."
            className={`w-full px-4 py-4 rounded-xl
          bg-[#090d18] text-white placeholder-gray-500
          border ${
            submitted && !newComment.comment
              ? "border-red-500"
              : "border-white/10"
          }
          focus:outline-none focus:ring-2
          focus:ring-blue-500/50 focus:border-blue-500
          transition-all duration-200`}
          />

          {submitted && !newComment.comment && (
            <p className="text-red-400 text-sm mt-2">Answer cannot be empty.</p>
          )}

          <div className="flex justify-end mt-4">
            <button
              onClick={handleSubmit}
              className="flex items-center gap-2 px-6 py-3
            rounded-xl cursor-pointer
            bg-gradient-to-r from-blue-600 to-cyan-500
            hover:from-blue-500 hover:to-cyan-400
            text-white font-semibold shadow-lg
            shadow-blue-500/20 transition-all
            duration-300 hover:scale-[1.02]
            active:scale-95"
            >
              <span>Submit Answer</span>
              <Send size={17} />
            </button>
          </div>
        </div>

        {/* Answers Header */}
        <div className="flex items-center justify-between mt-10 mb-6">
          <h2 className="text-2xl font-bold text-white">Answers</h2>

          <span
            className="text-sm text-gray-400
        bg-white/5 px-3 py-1.5 rounded-lg"
          >
            {comments.length} answers
          </span>
        </div>

        {/* Answers List */}
        {comments
          .slice()
          .reverse()
          .map((comment) => (
            <div
              key={comment._id}
              className="mb-4 p-5 rounded-2xl
            bg-[#111827] border border-white/10
            hover:border-blue-500/30
            transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-9 h-9 rounded-full
              bg-gradient-to-br from-purple-500 to-blue-600
              flex items-center justify-center
              text-white font-bold"
                >
                  {comment.username?.charAt(0)}
                </div>

                <p className="text-sm font-semibold text-gray-300">
                  {comment.username}
                </p>
              </div>

              <p
                className="text-gray-200 text-base leading-relaxed
            break-words"
              >
                {comment.comment}
              </p>
            </div>
          ))}

        {/* Empty State */}
        {comments.length === 0 && (
          <div
            className="flex flex-col items-center
        justify-center py-16 px-6 rounded-2xl
        bg-[#111827] border border-white/10 text-center"
          >
            <div
              className="w-16 h-16 rounded-full
          bg-blue-500/10 flex items-center
          justify-center mb-4"
            >
              <AlertCircle size={32} className="text-blue-400" />
            </div>

            <p className="text-lg font-semibold text-white mb-2">
              No answers yet
            </p>

            <p className="text-sm text-gray-400">
              Be the first to share your thoughts!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Comments;
