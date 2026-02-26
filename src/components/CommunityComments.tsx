import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Users } from 'lucide-react';
import { motion } from 'motion/react';

const comments = [
  {
    name: "Sifat Ara Senjuti",
    title: "Engineer, Kuala Lampur, Malaysia",
    description: "In Bangladesh, There Are A Number Of Talented And Promising Youngsters Who Need A Little Bit Of Help To Flourish Their Lives; However A Lot Of Them Cannot Continue Studying Because Of Poverty And Lack Of Proper Financial Support. And I Believe That There Are A Lot Of Kind Hearted People Around The World Who Want To Help Those Children, But Only Because Of Proper Communication And Trust Issues They Are Worried And Feel Confused To Step Forward. In This Situation, 'Moral Parenting' Is A Brilliant Solution To This Problem. I Personally Think That It Is A Noble And Trustworthy Platform To Make Proper Connection Between People Who Need Help And Who Are Willing To Provide Help.",
    image: "https://picsum.photos/seed/david/100/100"
  },
  {
    name: "Khondaker Ehteshamul Kabir",
    title: "Deputy Secretary, Government Of Bangladesh.",
    description: "This Is The Best Platform For Those Who Wants To Engage Him/her But Could Not Do It Individually And Confidently. Moral Parenting Has A Dynamic Leadership Under Which I Believe The Organization Will Go Further And Continue To Help The Underprivileged Students In Changing Their Lives.",
    image: "https://picsum.photos/seed/maria/100/100"
  },
  {
    name: "Syed Nazrul Alam",
    title: "General Manager, HR & Admin, KSRM 2nd Batch, Jahangirnagar University.",
    description: "Hats Off To The Organizers! Brilliant / Unparalleled Idea! It's Really Not Possible To Explain With Few Words The Impact It Will Put On The Society, Specially The Poor But Extra Ordinary Meritorious Students And Their Parents / Family. May Allah SWT Give Courage To The Organizers To Put More Effort And Carry It Further! Wishing All The Best!",
    image: "https://picsum.photos/seed/maria/100/100"
  },
  {
    name: "Md. Saidur Rahman",
    title: "Teacher, Khulna University.",
    description: "Moral Parenting Is A Great Initiative To Help Disadvantaged Student To Continue Their Education, Otherwise They Could Not Finish Their Degrees Due To Financial Crisis. What I Like Most That It Creates A Shadow Parenting Responsibility To The Child, Which Can Last Even After Their Scholarship Finishes. The Organization Also Maintains Fair And Transparent Distribution Of Money To The Moral Child. I Wish Their Continued Support To The Disadvantaged Students In Bangladesh.",
    image: "https://picsum.photos/seed/maria/100/100"
  },
  {
    name: "Dr. Nahid Rozalin",
    title: "University Teacher, United Kingdom.",
    description: "I Feel Honored To Be Able To Contribute For Such A Good Cause. I Hope This Little Contribution Will Make A Difference To These Children's Lives. I Hope They Will Not Drop Out Of The Education And Will Optimize Every Available Resource They Get To Complete Their Education. Only Education Can Give Them A Bright And Stable Future. I Like To Thank The Management For Such An Initiative.",
    image: "https://picsum.photos/seed/maria/100/100"
  },
  {
    name: "Tasnima Aziza",
    title: "Teacher, Jahangirnagar University",
    description: "This Is A Great Initiative To Support The Financially Challenged Student. I Feel Proud To Be A Part (volunteer, Moral Parent) Of This Effort. Wish The Trust Will Play This Awesome Role For The Students And Will Help Them To Be Successful In Their Lives",
    image: "https://picsum.photos/seed/mark/100/100"
  },
  {
    name:
      "কাজী শহীদুল ইসলাম",
    title: "মোরাল প্যারেন্ট যুগ্ম পরিচালক, বাংলাদেশ ব্যাংক, প্রধান কার্যালয়, ঢাকা।",
    description: "As a partner in the social development of the country, contributing to the development of the education of an individual or family is the best way. If a child of a family can become a person by learning and becoming educated, his family, as well as the country and the nation, benefits. In our country, many socially backward, poor and orphaned children are still unable to use their talents due to economic problems. Even though many established individuals want to help the children of poor and helpless families in their education to a limited extent, they cannot find or even search for those who really need help and support. Moral Parent is finding the indomitable talented children of the society and introducing them to financially and mentally developed people and, with the overall cooperation of these people, is contributing to keeping the dreams of poor and helpless families alive. I am grateful to the Moral Parent organization for creating the opportunity to provide support as a moral parent to a talented and helpless child through this organization. I hope that the morale of parents will continue to improve and that the established community of society will come forward to support the education of poor and helpless children through this organization.",
    image: "https://picsum.photos/seed/hq/100/100"
  },
  {
    name: "Assoc Prof Dr Mainul Islam",
    title: "Mechanical Engineering, University Of Southern Queensland, Australia",
    description: "Moral Parenting Has Provided Many Of Us With A Great Opportunity To Be The Moral Parents Of Some Less Privileged Kids In Our Society. Wish All The Best For This Organization!",
    image: "https://picsum.photos/seed/mark/100/100"
  },
  {
    name:
      "ড. আব্দুল আলীম খান",
    title: "গণ প্রজাতন্ত্রের কর্মচারি, ঢাকা",
    description: "দায় ও দায়িত্ব নিয়েই আমরা মানুষ - মাঝে মাঝেই একথাটা আমরা ভুলে যাই। যান্ত্রিক এ জীবনের প্রতিষ্ঠার ইঁদুর দৌড়ে আমরা প্রতেকেই এত ব্যস্ত থাকি যে, দিন শেষে আমরা বড় বিচ্ছিন্ন হয়ে পড়ি। এই বিচ্ছিন্নতা আমাদের সমাজ সচেতনতার বিপরীতে সমাজ বিচ্ছিন্ন করে তোলে।এর ব্যতিক্রম কিছু মানুষও আছেন, যারা নিজেদের স্বচ্ছন্দ জীবনযাপনের পাশাপাশি সমাজের পিছিয়ে পড়া মানুষগুলোর কথাও চিন্তা করেন। তেমন কিছু উদ্যোগী মানুষ মিলে গড়ে তুলেছেন মোরাল প্যারেন্টিং ট্রাষ্ট। সমাজের অদম্য মেধাবী যারা অর্থাভাবে শিক্ষাব্যয় বহনে অসচ্ছল, তাদের বৃত্তি প্রদানের জন্য তাঁরা গড়ে তুলেছেন এই মানবিক প্রতিষ্ঠান। মোরাল প্যারেন্টিং ট্রাস্টের আহবানে সাড়া দিয়ে অনেকেই এগিয়ে এসেছেন, সবপ্ন দেখিয়েছেন অসংখ্য অদম্য মেধাবীদের। Moral Parenting নামক এই মানবিক উদ্যোগে আমরা আপনাকে আমাদের পাশে চাই, সাথে চাই।",
    image: "https://picsum.photos/seed/hq/100/100"
  },
  {
    name: "মো: তাহসিনুল হক",
    title: "সহকারী অধ্যাপক কলেজ অব ডেন্টিস্ট্রি কিং সাউদ ইউনিভার্সিটি রিয়াদ, সৌদি আরব",
    description: "আমাদের চলার পথে ঘটে যাওয়া কত শত মন খারাপের ঘটনা অবিরত আমাদের চোখ এড়িয়ে যাই। হয়ত দেখেও দেখিনা বা বুঝিনা সেসব ঘটনার করুন রূপ। স্বচ্ছলতার চাদর মুড়িয়ে পথচলা এই আমরা কখনও অনুভব করিনা, না পাওয়ার বেদনার চাদরে আটকে থাকা দারিদ্রতা। মহান রবের কৃপায় পাওয়া স্বচ্ছলতাকে কাজে লাগিয়ে অস্বচ্ছল মানুষের পাশে দাঁড়ানোর সুযোগ সবাই কাজে লাগাতে পারেনা। অসচ্ছল পরিবারের মেধাবী সন্তানেরা হারিয়ে যায় বাস্তবতার মুখোমুখি দাঁড়িয়ে। সামর্থবান মানুষের অস্বচ্ছল মানসিকতার কাছে হার মেনে যায় মানবিকতা। এর মাঝেও ঘুরে দাঁড়ায় মানবিক হৃদয়ের মানুষগুলো; তৈরী হয় নতুন গল্প, নতুন পথচলা, ফলশ্রুতিতে আলোর মুখ দেখে অন্ধকারে হারিয়ে যেতে বসা কিছু মেধাবী তরুণ তরুণী।মোরাল প্যারেন্টিং কে আমি এভাবেই পেয়েছি সম্ভবনাময় মেধাবী প্রজন্মের পাশে আলোকবর্তিকা রূপে।মানবিক মানুষ খোঁজার মাধ্যম হিসাবে এগিয়ে চলুক মোরাল প্যারেন্টিং । নিরন্তন শুভেচ্ছা।",
    image: "https://picsum.photos/seed/mark/100/100"
  },
];

export default function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [height, setHeight] = useState(0);
  const [expanded, setExpanded] = useState({});

  const slideRefs = useRef([]);

  const next = () =>
    setCurrentIndex((prev) => (prev + 1) % comments.length);

  const prev = () =>
    setCurrentIndex((prev) => (prev - 1 + comments.length) % comments.length);

  const toggleExpand = (index) => {
    setExpanded((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const getTruncatedText = (text, index) => {
    const words = text.split(' ');
    const isExpanded = expanded[index];

    if (words.length <= 20) return text;

    return isExpanded
      ? text
      : words.slice(0, 20).join(' ') + '...';
  };

  useEffect(() => {
    const currentSlide = slideRefs.current[currentIndex];
    if (currentSlide) {
      setHeight(currentSlide.offsetHeight);
    }
  }, [currentIndex, expanded]);

  return (
    <div className="relative py-8 px-6 bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 overflow-hidden">

      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-200 rounded-full blur-3xl opacity-30"></div>
      <div className="mb-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex comments-center gap-2 px-4 py-2 bg-secondary/5 rounded-full text-secondary font-bold text-xs uppercase tracking-[0.2em] mb-8"
        >
          <Users className="w-4 h-4" /> Community Voice
        </motion.div>
        <h1 className="lg:text-5xl md:text-4xl xm:text-3xl italic mb-8 tracking-tight">Voices of Impact</h1>
        <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
          A collection of stories, gratitude, and conversations from the heart of our global mission.
        </p>
      </div>

      <div className="relative max-w-3xl mx-auto">

        <div
          className="overflow-hidden rounded-3xl bg-white/70 backdrop-blur-xl border border-white/40 shadow-[0_10px_40px_rgba(0,0,0,0.08)] transition-all duration-500"
          style={{ height }}
        >
          <div
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {comments.map((item, index) => {
              const words = item.description.split(' ');
              const isLong = words.length > 20;
              const isExpanded = expanded[index];

              return (
                <div
                  key={index}
                  ref={(el) => (slideRefs.current[index] = el)}
                  className="min-w-full px-12 py-8 flex comments-center justify-center"
                >
                  <div className="text-center max-w-md">

                    <div className="flex justify-center mb-6">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md"
                      />
                    </div>

                    <h2 className="text-2xl font-semibold text-slate-900">
                      {item.name}
                    </h2>

                    <p className="text-sm text-blue-600 font-medium mt-1 mb-4">
                      {item.title}
                    </p>

                    <p className="text-slate-600 leading-relaxed">
                      {getTruncatedText(item.description, index)}
                    </p>

                    {isLong && (
                      <button
                        onClick={() => toggleExpand(index)}
                        className="mt-3 text-blue-600 font-medium hover:text-blue-800 transition"
                      >
                        {isExpanded ? 'See less' : 'Learn more'}
                      </button>
                    )}

                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <button
          onClick={prev}
          className="items-center absolute left-0 top-1/2 -translate-y-1/2 -translate-x-14 w-11 h-11 rounded-full bg-white/80 backdrop-blur-md border border-white/50 shadow-md flex comments-center justify-center hover:scale-110 transition"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={next}
          className="items-center absolute right-0 top-1/2 -translate-y-1/2 translate-x-14 w-11 h-11 rounded-full bg-white/80 backdrop-blur-md border border-white/50 shadow-md flex comments-center justify-center hover:scale-110 transition"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div className="flex justify-center gap-3 mt-10">
          {comments.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`transition-all duration-500 rounded-full ${index === currentIndex
                ? 'w-10 h-2 bg-slate-900'
                : 'w-2 h-2 bg-slate-300'
                }`}
            />
          ))}
        </div>

      </div>
    </div>
  );
}