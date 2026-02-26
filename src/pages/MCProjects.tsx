import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import React from 'react';

const articles = [
  {
    id: 1,
    title: "Winter clothing gift",
    excerpt: "Like the last two years, this time too we are going to start the \"Winter Clothes Gift\" program.",
    content: "...",
    image_url: "https://cdn.pixabay.com/photo/2022/02/05/22/08/toddler-6995812_1280.jpg",
    author: "Dr. Elena Vance",
    date: "Feb 15, 2026",
    category: "Humanitarian",
    readTime: "6 min read"
  },
  {
    id: 2,
    title: "MPT Blood Bank",
    excerpt: "Anyone can take blood from here if needed, but priority will be given to moral parents and their relatives.",
    content: "...",
    image_url: "https://cdn.pixabay.com/photo/2020/04/17/08/11/blood-5053766_1280.jpg",
    author: "Marcus Thorne",
    date: "Feb 10, 2026",
    category: "Humanitarian",
    readTime: "8 min read"
  },
  {
    id: 3,
    title: "Volunteer service",
    excerpt: "Our moral children not only receive help from society, but they also participate in various social activities to the best of their ability. The main goal of moral parenting is to contribute to the formation of a moral society.",
    content: "...",
    image_url: "https://cdn.pixabay.com/photo/2017/08/18/06/50/volunteers-2654000_1280.jpg",
    author: "Sarah Jenkins",
    date: "Jan 28, 2026",
    category: "Environment",
    readTime: "10 min read"
  },
  {
    id: 4,
    title: "Condolences to the Palestinian people",
    excerpt: "The world's largest mourning book initiative: An exceptional humanitarian protest by a family of moral parenting for Palestine!",
    content: "...",
    image_url: "https://cdn.pixabay.com/photo/2017/07/22/15/31/flag-2528991_1280.jpg",
    author: "Sarah Jenkins",
    date: "Jan 28, 2026",
    category: "Environment",
    readTime: "10 min read"
  }
];

export default function MCProjects() {
  const [showAll, setShowAll] = React.useState(false);

  // Show first 3 articles unless showAll is true
  const visibleArticles = showAll ? articles : articles.slice(0, 3);

  return (
    <div className="pt-15 pb-15 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-8">
          <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-[0.3em] mb-4">
            <div className="w-8 h-[1px] bg-primary"></div>
            Humanitarian Base
          </div>

          <h1 className="lg:text-5xl md:text-3xl text-2xl mb-6">Recent initiative by Moral Childs</h1>

          <p className="text-gray-500 max-w-3xl">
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
              <Link to={`/mcprojects/${article.id}`} className="block">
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
                  Read Article <ArrowRight className="w-4 h-4" />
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
              Show More Projects
            </button>
          </div>
        )}
      </div>
    </div>
  );
}