import { ArrowRight } from "lucide-react";

const stories = [
  {
    id: 1,
    title: "A New Beginning for Sarah",
    content: "Thanks to the Education for All program, Sarah is now attending school and pursuing her dreams of becoming a doctor.",
    image_url: "https://picsum.photos/seed/story1/800/600",
    author: "Admin",
    created_at: new Date().toISOString()
  },
  {
    id: 2,
    title: "Rebuilding After the Storm",
    content: "The community of Riverdale is slowly recovering after the devastating floods, thanks to our disaster relief efforts.",
    image_url: "https://picsum.photos/seed/story2/800/600",
    author: "Volunteer Team",
    created_at: new Date().toISOString()
  }
];



export default function NewStories() {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-16">
          <div className="md:col-span-1">
            <div className="text-primary font-bold uppercase tracking-widest mb-4">News & Stories</div>
            <h2 className="text-4xl md:text-5xl mb-6">Join Us in Making a Difference</h2>
            <p className="text-gray-500 mb-8">
              Read about our latest projects, success stories from our moral children, and updates from the field.
            </p>
            <button className="flex items-center gap-2 font-bold text-secondary hover:gap-4 transition-all">
              View All Stories <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          <div className="md:col-span-2 grid md:grid-cols-2 gap-8">
            {stories.map((story) => (
              <div key={story.id} className="group cursor-pointer">
                <div className="relative h-64 rounded-3xl overflow-hidden mb-6 shadow-lg">
                  <img
                    src={story.image_url}
                    alt={story.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h4 className="text-xl mb-2 group-hover:text-primary transition-colors">{story.title}</h4>
                <p className="text-gray-500 text-sm line-clamp-2 mb-4">{story.content}</p>
                <div className="flex items-center justify-between text-[10px] uppercase font-bold text-gray-400 tracking-widest">
                  <span>By {story.author}</span>
                  <span>{new Date(story.created_at).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}