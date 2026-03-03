import { GraduationCap, MapPin, Mail } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-16 bg-gradient-to-b from-slate-50 to-slate-100"
    >
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        {/* Profile Image */}
        <div className="mb-8 flex justify-center">
          <div className="w-40 h-40 rounded-full bg-slate-200 border-2 border-slate-200 overflow-hidden flex items-center justify-center">
            <span className="text-5xl text-slate-400 font-light">CS</span>
          </div>
        </div>

        {/* Name and Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
          Chi-Jung Sui
        </h1>
        <p className="text-xl md:text-2xl text-slate-600 font-medium mb-2">
          隋季蓉
        </p>
        
        {/* Position */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <GraduationCap className="w-5 h-5 text-slate-500" />
          <span className="text-lg text-slate-600">Assistant Professor</span>
        </div>

        {/* Affiliation */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <MapPin className="w-4 h-4 text-slate-500" />
          <span className="text-slate-600">University of Taipei (臺北市立大學)</span>
        </div>

        {/* Research Focus */}
        <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Researching <span className="text-slate-800 font-medium">Self-Regulated Learning</span>, 
          {' '}Socio-Scientific Argumentation, and the integration of 
          {' '}Generative AI in STEM Education.
        </p>

        {/* Contact Email Preview */}
        <div className="mt-8 flex items-center justify-center gap-2 text-slate-500">
          <Mail className="w-4 h-4" />
          <a 
            href="mailto:chrosui@gmail.com"
            className="text-sm hover:text-sky-500 transition-colors"
          >
            chrosui@gmail.com
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-16 animate-bounce">
          <div className="w-6 h-10 mx-auto border-2 border-slate-300 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-slate-400 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
