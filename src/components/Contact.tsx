import { Mail, MapPin, ExternalLink, GraduationCap } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
            Contact
          </h2>
          <div className="w-16 h-1 bg-slate-700 mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Information */}
          <div className="space-y-6">
            <div className="p-6 bg-slate-50 rounded-lg border border-slate-200">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-slate-200 rounded-lg">
                  <Mail className="w-6 h-6 text-slate-700" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">Email</h3>
                  <div className="space-y-1">
                    <a
                      href="mailto:chrosui@gmail.com"
                      className="block text-slate-600 hover:text-sky-500 transition-colors"
                    >
                      chrosui@gmail.com
                    </a>
                    <a
                      href="mailto:cjsui@mail.naer.edu.tw"
                      className="block text-slate-600 hover:text-sky-500 transition-colors"
                    >
                      cjsui@mail.naer.edu.tw
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-50 rounded-lg border border-slate-200">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-slate-200 rounded-lg">
                  <MapPin className="w-6 h-6 text-slate-700" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">Office</h3>
                  <p className="text-slate-600">
                    University of Taipei (臺北市立大學)
                  </p>
                  <p className="text-sm text-slate-500 mt-1">
                    New Taipei City, Taiwan
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-50 rounded-lg border border-slate-200">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-slate-200 rounded-lg">
                  <GraduationCap className="w-6 h-6 text-slate-700" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">Affiliation</h3>
                  <p className="text-slate-600">
                    Research Center for Testing and Assessment
                  </p>
                  <p className="text-sm text-slate-500 mt-1">
                    National Academy for Educational Research
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Academic Profiles */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">
              Academic Profiles
            </h3>
            
            <a
              href="#"
              className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg border border-slate-200 hover:border-slate-300 hover:shadow-sm transition-all"
            >
              <div className="p-2 bg-slate-200 rounded-md">
                <ExternalLink className="w-5 h-5 text-slate-700" />
              </div>
              <div>
                <p className="font-medium text-slate-900">Google Scholar</p>
                <p className="text-sm text-slate-500">View research profile and citations</p>
              </div>
            </a>

            <a
              href="#"
              className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg border border-slate-200 hover:border-slate-300 hover:shadow-sm transition-all"
            >
              <div className="p-2 bg-slate-200 rounded-md">
                <ExternalLink className="w-5 h-5 text-slate-700" />
              </div>
              <div>
                <p className="font-medium text-slate-900">ResearchGate</p>
                <p className="text-sm text-slate-500">Connect and follow research</p>
              </div>
            </a>

            <a
              href="#"
              className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg border border-slate-200 hover:border-slate-300 hover:shadow-sm transition-all"
            >
              <div className="p-2 bg-slate-200 rounded-md">
                <ExternalLink className="w-5 h-5 text-slate-700" />
              </div>
              <div>
                <p className="font-medium text-slate-900">ORCID</p>
                <p className="text-sm text-slate-500">Unique researcher identifier</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
