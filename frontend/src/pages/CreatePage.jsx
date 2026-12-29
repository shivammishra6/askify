import React, { useState } from "react";
import { useUser } from "@clerk/clerk-react";
import { useQuestionStore } from "../store/question";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import { MessageCircleQuestion, Send } from "lucide-react";

const CreatePage = () => {
  const { user } = useUser();
  const navigate = useNavigate(); // Initialize navigate
  const [newQuestion, setNewQuestion] = useState({
    username: user.fullName,
    userId: user.id,
    question: "",
    likes: 0,
    dislikes: 0,
  });

  const { createQuestion } = useQuestionStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Submitted question:", newQuestion.question);
    console.log(newQuestion);

    const { success, message } = await createQuestion(newQuestion);

    console.log("Success:", success);
    console.log("Message:", message);

    if (success) {
      navigate("/"); // Redirect to homepage
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center
  bg-[#090d18] px-4 py-24"
    >
      <div className="w-full max-w-xl">
        {/* Form Card */}
        <div
          className="bg-[#111827] border border-white/10
      rounded-3xl p-6 sm:p-8
      shadow-2xl shadow-blue-500/5"
        >
          {/* Header */}
          <div className="text-center mb-8">
            <div
              className="w-16 h-16 mx-auto mb-4 rounded-2xl
          bg-gradient-to-br from-blue-600 to-cyan-400
          flex items-center justify-center
          shadow-lg shadow-blue-500/20"
            >
              <MessageCircleQuestion size={32} className="text-white" />
            </div>

            <h2 className="text-3xl font-extrabold text-white mb-2">
              Ask a Question
            </h2>

            <p className="text-gray-400 text-sm">
              Have something on your mind? Ask the community.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="question"
                className="block text-gray-300 mb-2
              font-semibold text-sm"
              >
                Your Question
              </label>

              <input
                type="text"
                id="question"
                value={newQuestion.question}
                onChange={(e) =>
                  setNewQuestion({
                    ...newQuestion,
                    question: e.target.value,
                  })
                }
                placeholder="What would you like to know?"
                className="w-full p-4 rounded-xl
              bg-[#090d18] text-white
              placeholder-gray-500
              border border-white/10
              focus:outline-none
              focus:ring-2 focus:ring-blue-500/50
              focus:border-blue-500
              transition-all duration-200"
                required
              />

              <p className="text-xs text-gray-500 mt-2">
                Keep your question clear and specific.
              </p>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full flex items-center
            justify-center gap-2
            bg-gradient-to-r from-blue-600 to-cyan-500
            hover:from-blue-500 hover:to-cyan-400
            text-white font-bold py-3.5 px-4
            rounded-xl cursor-pointer
            shadow-lg shadow-blue-500/20
            transition-all duration-300
            hover:scale-[1.02] active:scale-95"
            >
              <span>Post Question</span>
              <Send size={18} />
            </button>
          </form>
        </div>

        {/* Footer */}
        <p className="text-center text-gray-500 text-xs mt-6">
          Join the conversation. Learn something new.
        </p>
      </div>
    </div>
  );
};

export default CreatePage;
