import React, { useEffect } from "react";
import Post from "./Post";
import { useQuestionStore } from "../store/question";
import { Link } from "react-router-dom";
import {
  Plus,
  MessageCircleQuestion
} from "lucide-react";

const Feed = () => {
  const { fetchQuestions, questions } = useQuestionStore();

  useEffect(() => {
    fetchQuestions();
  }, [fetchQuestions]);

  return (
    
<div className="min-h-screen bg-[#090d18] px-4 py-24">

<div className="max-w-[680px] mx-auto">

  {/* Hero Section */}
  <div className="relative overflow-hidden rounded-3xl
    border border-white/10 bg-gradient-to-br
    from-[#14233d] via-[#111827] to-[#111827]
    p-7 sm:p-10 mb-8">

    {/* Decorative background */}
    <div className="absolute -top-20 -right-20
      w-64 h-64 rounded-full bg-blue-500/10 blur-3xl" />

    <div className="relative z-10">

      <div className="inline-flex items-center gap-2
        px-3 py-1.5 rounded-full
        bg-blue-500/10 border border-blue-400/20
        text-blue-400 text-xs font-semibold mb-5">
        <span className="w-2 h-2 rounded-full bg-blue-400" />
        ASKIFY COMMUNITY
      </div>

      <h1 className="text-3xl sm:text-4xl
        font-extrabold text-white leading-tight mb-4">
        Curiosity starts <br className="hidden sm:block" />
        with a <span className="text-transparent
          bg-clip-text bg-gradient-to-r
          from-cyan-400 to-blue-500">
          question.
        </span>
      </h1>

      <p className="text-gray-400 text-sm sm:text-base
        leading-relaxed max-w-lg mb-7">
        Explore questions, share your knowledge, and
        learn from the community. Have something to ask?
        Start a conversation.
      </p>

      <Link
        to="/create"
        className="inline-flex items-center gap-2
          px-5 py-3 rounded-xl
          bg-gradient-to-r from-blue-600 to-cyan-500
          hover:from-blue-500 hover:to-cyan-400
          text-white font-semibold text-sm
          shadow-lg shadow-blue-500/20
          transition-all duration-300
          hover:scale-105"
      >
        <Plus size={18} />
        Ask a Question
      </Link>

    </div>
  </div>

  {/* Feed Information */}
  <div className="flex flex-col sm:flex-row
    sm:items-center justify-between gap-4 mb-6">

    <div>
      <h2 className="text-2xl font-bold text-white mb-1">
        Explore Questions
      </h2>
      <p className="text-sm text-gray-500">
        Discover what the community is talking about.
      </p>
    </div>

    <div className="flex items-center gap-2
      px-4 py-2 rounded-xl bg-[#111827]
      border border-white/10 w-fit">
      <MessageCircleQuestion
        size={17}
        className="text-blue-400"
      />
      <span className="text-sm font-semibold text-gray-300">
        {questions.length} Questions
      </span>
    </div>

  </div>

  {/* Feed Label */}
  <div className="flex items-center gap-2 mb-5">
    <div className="w-1 h-6 rounded-full
      bg-gradient-to-b from-cyan-400 to-blue-600" />
    <h3 className="text-lg font-bold text-white">
      Latest Discussions
    </h3>
  </div>

  {/* Question Cards */}
  <div className="flex flex-col gap-3">

    {questions.length > 0 ? (
      questions
        .slice()
        .reverse()
        .map((question) => (
          <Post
            key={question._id}
            question={question}
          />
        ))
    ) : (
      <div className="flex flex-col items-center
        justify-center text-center py-16 px-6
        rounded-2xl bg-[#111827]
        border border-white/10">

        <div className="w-16 h-16 rounded-2xl
          bg-blue-500/10 flex items-center
          justify-center mb-5">
          <MessageCircleQuestion
            size={32}
            className="text-blue-400"
          />
        </div>

        <h3 className="text-xl font-bold text-white mb-2">
          It's quiet here!
        </h3>

        <p className="text-gray-400 text-sm max-w-sm mb-6">
          No questions have been posted yet.
          Be the first to start a discussion.
        </p>

        <Link
          to="/create"
          className="px-5 py-3 rounded-xl
            bg-blue-600 hover:bg-blue-500
            text-white font-semibold text-sm
            transition-all"
        >
          Ask the First Question
        </Link>

      </div>
    )}

  </div>

  {/* Bottom Footer */}
  {questions.length > 0 && (
    <div className="text-center py-10">
      <p className="text-sm text-gray-500">
        You're all caught up!
      </p>
      <p className="text-xs text-gray-600 mt-1">
        Keep exploring and sharing knowledge.
      </p>
    </div>
  )}

</div>
</div>

  );
};

export default Feed;
