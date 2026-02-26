import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import React from 'react';

const articles = [
  {
    id: 1,
    title: "Basic Computer Course",
    excerpt: "Exploring how technology and local empowerment are reshaping the way we provide disaster relief.",
    content: "...",
    image_url: "https://cdn.pixabay.com/photo/2016/11/23/14/45/coding-1853305_1280.jpg",
    author: "Dr. Elena Vance",
    date: "Feb 15, 2026",
    category: "Innovation",
    readTime: "6 min read"
  },
  {
    id: 2,
    title: "Research & Study Abroad",
    excerpt: "Why investing in primary education in marginalized communities is the most effective way to break the cycle of poverty.",
    content: "...",
    image_url: "https://cdn.pixabay.com/photo/2017/10/04/09/56/chemist-2815640_1280.jpg",
    author: "Marcus Thorne",
    date: "Feb 10, 2026",
    category: "Education",
    readTime: "8 min read"
  },
  {
    id: 3,
    title: "IELTS & Online English Adda",
    excerpt: "Understanding the disproportionate impact of global warming on the world's poorest regions.",
    content: "...",
    image_url: "https://cdn.pixabay.com/photo/2018/09/04/10/06/man-3653346_1280.jpg",
    author: "Sarah Jenkins",
    date: "Jan 28, 2026",
    category: "Environment",
    readTime: "10 min read"
  },
  {
    id: 4,
    title: "Personal Leadership & Management Development",
    excerpt: "Understanding the disproportionate impact of global warming on the world's poorest regions.",
    content: "...",
    image_url: "https://cdn.pixabay.com/photo/2020/03/09/16/22/board-4916237_1280.jpg",
    author: "Sarah Jenkins",
    date: "Jan 28, 2026",
    category: "Environment",
    readTime: "10 min read"
  },
  {
    id: 5,
    title: "Python Programming Language",
    excerpt: "Understanding the disproportionate impact of global warming on the world's poorest regions.",
    content: "...",
    image_url: "https://cdn.pixabay.com/photo/2020/09/27/13/15/data-5606639_1280.jpg",
    author: "Sarah Jenkins",
    date: "Jan 28, 2026",
    category: "Environment",
    readTime: "10 min read"
  },
  {
    id: 6,
    title: "Learn IELTS — Achieve the Score That Unlocks Your Global Future",
    excerpt: "Understanding the disproportionate impact of global warming on the world's poorest regions.",
    content: "...",
    image_url: "https://cdn.pixabay.com/photo/2017/07/20/03/53/homework-2521144_1280.jpg",
    author: "Sarah Jenkins",
    date: "Jan 28, 2026",
    category: "Environment",
    readTime: "10 min read"
  },
  {
    id: 7,
    title: "Learn Japanese Language — Build your Career in Japan",
    excerpt: "Understanding the disproportionate impact of global warming on the world's poorest regions.",
    content: "...",
    image_url: "https://cdn.pixabay.com/photo/2017/05/26/11/10/language-2345801_1280.jpg",
    author: "Sarah Jenkins",
    date: "Jan 28, 2026",
    category: "Environment",
    readTime: "10 min read"
  },
  {
    id: 8,
    title: "Learn Chinese and unlock global opportunities!",
    excerpt: "Understanding the disproportionate impact of global warming on the world's poorest regions.",
    content: "...",
    image_url: "https://cdn.pixabay.com/photo/2023/06/16/11/47/books-8067850_1280.jpg",
    author: "Sarah Jenkins",
    date: "Jan 28, 2026",
    category: "Environment",
    readTime: "10 min read"
  },
];
export default function OnlineCourses() {
  const [showAll, setShowAll] = React.useState(false);

  // Show first 3 articles unless showAll is true
  const visibleArticles = showAll ? articles : articles.slice(0, 3);

  return (
    <div className="pt-16 pb-24 bg-gray-100 min-h-screen ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-16">
          <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-[0.3em] mb-4">
            <div className="w-8 h-[1px] bg-primary"></div>
            Knowledge Base
          </div>

          <h1 className="lg:text-4xl md:text-3xl sm:2xl mb-6">Recent Online Courses for Moral Child</h1>

          <p className="text-xl text-gray-500 max-w-3xl">
            Insights, analysis, and stories from the front lines of global humanitarian work.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {visibleArticles.map((article, idx) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group"
            >
              <Link to={`/onlineCourse/${article.id}`} className="block">
                <div className="relative h-64 rounded-[32px] overflow-hidden mb-6 shadow-lg">
                  <img
                    src={article.image_url}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-primary">
                    {article.category}
                  </div>
                </div>

                <div className="flex items-center gap-4 text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-3">
                  <span>{article.date}</span>
                  <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                  <span>{article.readTime}</span>
                </div>

                <h3 className="text-2xl mb-3 group-hover:text-primary transition-colors leading-tight">
                  {article.title}
                </h3>

                <p className="text-gray-500 text-sm mb-6 line-clamp-3">
                  {article.excerpt}
                </p>

                <div className="flex items-center gap-2 font-bold text-sm text-secondary group-hover:gap-3 transition-all">
                  Read in Details <ArrowRight className="w-4 h-4" />
                </div>

              </Link>
            </motion.div>
          ))}
        </div>

        {/* Show More Button */}
        {!showAll && articles.length > 3 && (
          <div className="text-center mt-8">
            <button
              onClick={() => setShowAll(true)}
              className="px-6 py-3 bg-primary text-white font-bold rounded-full hover:bg-secondary transition-all"
            >
              Show More Courses
            </button>
          </div>
        )}
      </div>
    </div>
  );
}