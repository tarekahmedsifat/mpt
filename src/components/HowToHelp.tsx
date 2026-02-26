import { Globe, HandHeart, Heart, Megaphone, Users } from "lucide-react";

export default function HowToHelp() {
  const causes = [
    { icon: Heart, label: 'Donate', desc: 'Support our causes financially.' },
    { icon: Users, label: 'Volunteer', desc: 'Join our team on the ground.' },
    { icon: Megaphone, label: 'Spread Word', desc: 'Share our mission with others.' },
    { icon: Globe, label: 'Enter Way', desc: 'Find new ways to contribute.' },
    { icon: HandHeart, label: 'Fundraise', desc: 'Start your own campaign.' },
  ];

  return (
    <section className="py-10 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-gray-300"></div>
            <span className="uppercase tracking-[0.3em] font-bold text-gray-400 text-xs">How You Can Help</span>
            <div className="h-px w-12 bg-gray-300"></div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
          {causes.map((item) => (
            <div key={item.label} className="text-center flex flex-col items-center">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-md flex items-center justify-center mb-4 group hover:bg-primary transition-colors cursor-pointer">
                <item.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
              </div>
              <h4 className="text-lg mb-2">{item.label}</h4>
              <p className="text-[10px] text-gray-400 uppercase font-bold leading-tight">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="bg-accent hover:bg-yellow-500 text-gray-900 px-12 py-4 rounded-xl font-bold text-lg shadow-xl transition-all">
            Be a Moral Parent 
          </button>
        </div>
      </div>
    </section>
  );
}