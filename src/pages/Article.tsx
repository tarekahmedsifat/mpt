import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

const articles = [
  {
    id: 1,
    title: "The Future of Sustainable Aid",
    excerpt: "Exploring how technology and local empowerment are reshaping the way we provide disaster relief.",
    content: "...",
    image_url: "https://picsum.photos/seed/article1/1200/800",
    author: "Dr. Elena Vance",
    date: "Feb 15, 2026",
    category: "Innovation",
    readTime: "6 min read"
  },
  {
    id: 2,
    title: "Education: The Ultimate Equalizer",
    excerpt: "Why investing in primary education in marginalized communities is the most effective way to break the cycle of poverty.",
    content: "...",
    image_url: "https://picsum.photos/seed/article2/1200/800",
    author: "Marcus Thorne",
    date: "Feb 10, 2026",
    category: "Education",
    readTime: "8 min read"
  },
  {
    id: 3,
    title: "Climate Change and Vulnerable Populations",
    excerpt: "Understanding the disproportionate impact of global warming on the world's poorest regions.",
    content: "...",
    image_url: "https://picsum.photos/seed/article3/1200/800",
    author: "Sarah Jenkins",
    date: "Jan 28, 2026",
    category: "Environment",
    readTime: "10 min read"
  }
];

export default function ArticlesPage() {
  return (
    <div className="pt-16 pb-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-16">
          <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-[0.3em] mb-4">
            <div className="w-8 h-[1px] bg-primary"></div>
            Knowledge Base
          </div>

          <h1 className="text-5xl md:text-7xl mb-6">Recent Articles</h1>

          <p className="text-xl text-gray-500 max-w-3xl">
            Insights, analysis, and stories from the front lines of global humanitarian work.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {articles.map((article, idx) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group"
            >
              <Link to={`/articles/${article.id}`} className="block">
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

      </div>
    </div>
  );
}