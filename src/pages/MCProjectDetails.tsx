import { Link, useParams } from "react-router-dom";
import { ArrowRight, Globe, Mail } from "lucide-react";
import { motion } from "motion/react";

const articles = [
  {
    id: 1,
    title: "The Future of Sustainable Aid",
    excerpt: "Exploring how technology and local empowerment are reshaping disaster relief.",
    content: "Full article content here...\n\nSecond paragraph here...",
    image_url: "https://picsum.photos/seed/article1/1200/800",
    author: "Dr. Elena Vance",
    date: "Feb 15, 2026",
    category: "Innovation",
    readTime: "6 min read"
  },
  {
    id: 2,
    title: "Education: The Ultimate Equalizer",
    excerpt: "Why investing in primary education breaks the cycle of poverty.",
    content: "Full article content here...\n\nSecond paragraph here...",
    image_url: "https://picsum.photos/seed/article2/1200/800",
    author: "Marcus Thorne",
    date: "Feb 10, 2026",
    category: "Education",
    readTime: "8 min read"
  }
];

export default function MCProjectDetails() {
  const { id } = useParams();
  const article = articles.find(a => a.id === Number(id));

  if (!article) {
    return (
      <div className="pt-20 pb-24 text-center">
        <h1 className="text-4xl font-bold mb-4">Article Not Found</h1>
        <Link to="/mcprojects" className="text-primary font-bold">
          Back to Articles
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-16 pb-24 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>

          <Link
            to="/mcprojects"
            className="inline-flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-primary transition-colors mb-8"
          >
            <ArrowRight className="w-4 h-4 rotate-180" />
            Back to Articles
          </Link>

          <div className="flex items-center gap-3 text-primary font-bold text-xs uppercase tracking-widest mb-6">
            {article.category}
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
            {article.title}
          </h1>

          <div className="flex items-center gap-6 mb-12 pb-8 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 font-bold">
                {article.author[0]}
              </div>
              <div>
                <div className="text-sm font-bold text-gray-900">{article.author}</div>
                <div className="text-xs text-gray-400">Author</div>
              </div>
            </div>

            <div className="h-8 w-px bg-gray-100"></div>

            <div>
              <div className="text-sm font-bold text-gray-900">{article.date}</div>
              <div className="text-xs text-gray-400">{article.readTime}</div>
            </div>
          </div>

          <div className="rounded-[40px] overflow-hidden mb-12 shadow-2xl">
            <img
              src={article.image_url}
              alt={article.title}
              className="w-full h-auto"
            />
          </div>

          <div className="prose prose-lg prose-gray max-w-none">
            <p className="text-xl text-gray-600 leading-relaxed mb-8 font-medium italic">
              {article.excerpt}
            </p>

            <div className="text-gray-700 leading-relaxed space-y-6 text-lg">
              {article.content.split("\n\n").map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          <div className="mt-16 pt-12 border-t border-gray-100">
            <div className="bg-gray-50 rounded-[32px] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">

              <div>
                <h3 className="text-2xl font-bold mb-2">Share this article</h3>
                <p className="text-gray-500">Help us spread the word about our mission.</p>
              </div>

              <div className="flex gap-4">
                <button className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                  <Globe className="w-5 h-5" />
                </button>

                <button className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                  <Mail className="w-5 h-5" />
                </button>

                <button className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>

            </div>
          </div>

        </motion.div>

      </div>
    </div>
  );
}