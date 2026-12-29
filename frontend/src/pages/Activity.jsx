import React, { useEffect } from "react";
import Post from "../components/Post";
import { useUser } from "@clerk/clerk-react";
import { useQuestionStore } from "../store/question";
import { AlertCircle } from "lucide-react";

const Activity = () => {
  const { user } = useUser();
  const { fetchUserQuestions, questions } = useQuestionStore();

  useEffect(() => {
    fetchUserQuestions(user.id);
  }, [fetchUserQuestions]);

  return (
    
<div className="min-h-screen bg-[#090d18] px-4 py-24 pt-30">
  <div className="max-w-[680px] mx-auto">

    {/* Page Header */}
    <div className="flex items-center justify-between mb-6 px-1">
      <div>
        <h1 className="text-2xl font-bold text-white">
          Your Questions
        </h1>
        <p className="text-sm text-gray-400 mt-1">
          All the questions you've shared
        </p>
      </div>

      <span className="text-xs font-medium text-blue-400
        bg-blue-500/10 px-3 py-1.5 rounded-lg">
        {questions.length} questions
      </span>
    </div>

    {/* Questions List */}
    <div className="flex flex-col gap-3">
      {questions
        .slice()
        .reverse()
        .map((question) => (
          <Post
            key={question._id}
            question={question}
          />
        ))}
    </div>

    {/* Empty State */}
    {questions.length === 0 && (
      <div className="flex flex-col items-center justify-center
        py-14 px-6 rounded-xl text-center
        bg-[#111827] border border-white/10">

        <div className="w-14 h-14 rounded-full
          bg-blue-500/10 flex items-center
          justify-center mb-4">
          <AlertCircle size={28} className="text-blue-400" />
        </div>

        <p className="text-base font-semibold text-white mb-2">
          No questions yet
        </p>

        <p className="text-sm text-gray-400 max-w-[280px]">
          You haven't posted any questions yet.
          Click the + icon to ask your first question!
        </p>
      </div>
    )}

  </div>
</div>

  );
};

export default Activity;
