import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useQuestionStore } from "../store/question";
import { Pen, Send } from "lucide-react";

const Update = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { question } = location.state || {};
  const [updatedQuestion, setUpdatedQuestion] = useState(question);

  const { updateQuestion } = useQuestionStore();

  const handleUpdate = async () => {
    updateQuestion(updatedQuestion._id, updatedQuestion);
    navigate("/");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center
  bg-[#090d18] px-4 py-20"
    >
      <div
        className="w-full max-w-[480px] p-5 sm:p-6
    rounded-2xl bg-[#111827]
    border border-white/10 shadow-2xl shadow-black/30"
      >
        {/* Header */}
        <div className="text-center mb-6">
          <div
            className="w-12 h-12 mx-auto mb-3 rounded-xl
        bg-blue-500/10 flex items-center justify-center"
          >
            <Pen size={23} className="text-blue-400" />
          </div>

          <h2 className="text-xl font-bold text-white">Update Question</h2>

          <p className="text-sm text-gray-400 mt-1">
            Make changes to your question
          </p>
        </div>

        {/* Input */}
        <div>
          <label
            htmlFor="question"
            className="block text-sm text-gray-300 mb-2 font-medium"
          >
            Your Question
          </label>

          <input
            id="question"
            type="text"
            value={updatedQuestion.question}
            onChange={(e) =>
              setUpdatedQuestion({
                ...updatedQuestion,
                question: e.target.value,
              })
            }
            placeholder="Enter your question..."
            className="w-full px-4 py-3 rounded-xl
        bg-[#090d18] text-sm text-white
        placeholder-gray-500 border border-white/10
        focus:outline-none focus:ring-2
        focus:ring-blue-500/50 focus:border-blue-500
        transition-all duration-200"
          />
        </div>

        {/* Submit Button */}
        <button
          onClick={handleUpdate}
          className="w-full mt-5 flex items-center
      justify-center gap-2 px-4 py-3 rounded-xl
      cursor-pointer
      bg-gradient-to-r from-blue-600 to-cyan-500
      hover:from-blue-500 hover:to-cyan-400
      text-white text-sm font-semibold
      shadow-lg shadow-blue-500/20
      transition-all duration-300
      hover:scale-[1.01] active:scale-95"
        >
          <span>Save Changes</span>
          <Send size={16} />
        </button>
      </div>
    </div>
  );
};

export default Update;
