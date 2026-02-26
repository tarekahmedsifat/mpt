import { Link, useParams } from "react-router-dom";
import { ArrowRight, Globe, Mail } from "lucide-react";
import { motion } from "motion/react";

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

export default function OnlineCoursesDetails() {
  const { id } = useParams();
  const article = articles.find(a => a.id === Number(id));

  if (!article) {
    return (
      <div className="pt-20 pb-24 text-center">
        <h1 className="text-4xl font-bold mb-4">Courses Not Found</h1>
        <Link to="/onlineCourse" className="text-primary font-bold">
          Back to Courses
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-8 pb-12 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>

          <Link
            to="/onlineCourse"
            className="inline-flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-primary transition-colors mb-8"
          >
            <ArrowRight className="w-4 h-4 rotate-180" />
            Back to Courses
          </Link>

          <div className="flex items-center gap-3 text-primary font-bold text-xs uppercase tracking-widest mb-6">
            {article.category}
          </div>

          <h1 className="lg:text-4xl md:text-3xl sm:text-2xl font-bold mb-8 leading-tight">
            {article.title}
          </h1>

          <div className="flex items-center gap-6 mb-7 pb-8 border-b border-gray-100">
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
            <p className="text-gray-600 leading-relaxed mb-8 font-medium italic">
              {article.excerpt}
            </p>

            <div className="text-gray-700 leading-relaxed space-y-6 text-lg">
              {article.content.split("\n\n").map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          {/* <div className="mt-16 pt-12 border-t border-gray-100">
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
          </div> */}

        </motion.div>

      </div>
    </div>
  );
}