import { BookOpen, Award, Users, Lightbulb } from 'lucide-react';

const researchInterests = [
  {
    icon: BookOpen,
    title: 'Self-Regulated Learning (SRL)',
    description: 'Investigating how students develop metacognitive skills and self-regulation strategies in educational contexts.',
  },
  {
    icon: Users,
    title: 'Socio-Scientific Argumentation',
    description: 'Exploring argumentation processes in the context of socio-scientific issues and decision-making.',
  },
  {
    icon: Lightbulb,
    title: 'STEM Education',
    description: 'Developing integrated approaches to Science, Technology, Engineering, and Mathematics education.',
  },
  {
    icon: Award,
    title: 'Generative AI in Education',
    description: 'Examining how AI-driven tools can support learning and teaching processes.',
  },
];

const education = [
  {
    degree: 'Ph.D. in Science Education',
    institution: 'National Taiwan Normal University',
    year: 'Expected 2026',
  },
  {
    degree: 'M.S. in Science Education',
    institution: 'National Taiwan Normal University',
    year: '2020',
  },
  {
    degree: 'B.S. in Biology',
    institution: 'National Taiwan Normal University',
    year: '2018',
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
            About Me
          </h2>
          <div className="w-16 h-1 bg-slate-700 mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Academic Background */}
          <div>
            <h3 className="text-xl font-semibold text-slate-800 mb-6 flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              Academic Background
            </h3>
            <div className="space-y-4">
              {education.map((edu, index) => (
                <div
                  key={index}
                  className="p-4 bg-slate-50 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors"
                >
                  <p className="font-medium text-slate-900">{edu.degree}</p>
                  <p className="text-slate-600">{edu.institution}</p>
                  <p className="text-sm text-slate-500">{edu.year}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Research Interests */}
          <div>
            <h3 className="text-xl font-semibold text-slate-800 mb-6 flex items-center gap-2">
              <Lightbulb className="w-5 h-5" />
              Research Interests
            </h3>
            <div className="space-y-4">
              {researchInterests.map((interest, index) => (
                <div
                  key={index}
                  className="p-4 bg-slate-50 rounded-lg border border-slate-200 hover:border-slate-300 hover:shadow-sm transition-all"
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-slate-200 rounded-md">
                      <interest.icon className="w-5 h-5 text-slate-700" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">{interest.title}</p>
                      <p className="text-sm text-slate-600 mt-1">{interest.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
