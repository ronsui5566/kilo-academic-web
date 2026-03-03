import { useState } from 'react';
import { FileText, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';

interface Publication {
  id: number;
  title: string;
  authors: string[];
  journal: string;
  year: number;
  doi: string;
  abstract: string;
  keywords: string[];
}

const publications: Publication[] = [
  {
    id: 1,
    title: 'Does self-regulated learning happen? Learning socio-scientific argumentation through self-Assessment strategies',
    authors: ['Chi-Jung Sui', 'Miao-Hsuan Yen', 'Yi-Chen Lin', 'Chia-Yu Wang', 'Chun-Yen Chang'],
    journal: 'International Journal of Science Education (IJSE)',
    year: 2025,
    doi: 'https://doi.org/10.1080/09500693.2025.2537143',
    abstract: 'This study investigated the effects of three self-assessment designs on students\' socio-scientific argumentation and self-regulation in science education. The research examined how different scaffolding approaches influence learning outcomes and the development of metacognitive skills.',
    keywords: ['Self-Regulated Learning', 'Socio-Scientific Issues', 'Argumentation', 'Self-Assessment'],
  },
  {
    id: 2,
    title: 'STEM-5E Socio-Scientific Argumentation with Generative AI-Driven Scaffolding: Exploring the Interplay between Epistemic Beliefs and Learning Outcomes',
    authors: ['Chi-Jung Sui', 'Chun-Yen Chang', 'Miao-Hsuan Yen'],
    journal: 'Journal of Science Education and Technology (JOST)',
    year: 2025,
    doi: 'https://doi.org/10.1007/s10956-025-10257-6',
    abstract: 'This study explored how GAISSR (Generative AI-driven scaffolding for self-regulated learning) affects students\' argumentation performance and the role of epistemic beliefs about GenAI. The research examined metacognitive versus cognitive scaffolding approaches and their impact on learning outcomes.',
    keywords: ['STEM-5E', 'Generative AI', 'Epistemic Beliefs', 'Argumentation', 'Scaffolding'],
  },
];

function AuthorName({ name, isPrimary }: { name: string; isPrimary: boolean }) {
  return (
    <span className={isPrimary ? 'font-semibold text-slate-900' : 'text-slate-600'}>
      {name}
    </span>
  );
}

export default function Publications() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <section id="publications" className="py-20 bg-slate-50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
            Publications
          </h2>
          <div className="w-16 h-1 bg-slate-700 mx-auto rounded-full" />
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
            Selected peer-reviewed publications in science education and learning sciences.
          </p>
        </div>

        <div className="space-y-6">
          {publications.map((pub) => (
            <article
              key={pub.id}
              className="bg-white rounded-lg border border-slate-200 p-6 hover:shadow-md transition-shadow"
            >
              {/* Title */}
              <h3 className="text-lg font-semibold text-slate-900 mb-3 flex items-start gap-2">
                <FileText className="w-5 h-5 text-slate-500 flex-shrink-0 mt-0.5" />
                {pub.title}
              </h3>

              {/* Authors */}
              <div className="mb-3">
                <span className="text-sm text-slate-500">Authors: </span>
                <span className="text-sm text-slate-700">
                  {pub.authors.map((author, index) => (
                    <span key={index}>
                      <AuthorName 
                        name={author} 
                        isPrimary={author === 'Chi-Jung Sui'} 
                      />
                      {index < pub.authors.length - 1 && ', '}
                    </span>
                  ))}
                </span>
              </div>

              {/* Journal & Year */}
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="text-slate-600">{pub.journal}</span>
                <span className="w-1 h-1 bg-slate-400 rounded-full" />
                <span className="text-slate-600 font-medium">{pub.year}</span>
              </div>

              {/* Keywords */}
              <div className="flex flex-wrap gap-2 mb-4">
                {pub.keywords.map((keyword, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 text-xs font-medium text-slate-700 bg-slate-100 rounded-full"
                  >
                    {keyword}
                  </span>
                ))}
              </div>

              {/* Abstract Toggle */}
              <button
                onClick={() => setExpandedId(expandedId === pub.id ? null : pub.id)}
                className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition-colors mb-4"
              >
                {expandedId === pub.id ? (
                  <>
                    <ChevronUp className="w-4 h-4" />
                    Hide Abstract
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-4 h-4" />
                    Show Abstract
                  </>
                )}
              </button>

              {/* Abstract */}
              {expandedId === pub.id && (
                <div className="p-4 bg-slate-50 rounded-md border border-slate-200 mb-4">
                  <p className="text-sm text-slate-600 leading-relaxed">{pub.abstract}</p>
                </div>
              )}

              {/* DOI Link */}
              <a
                href={pub.doi}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-sky-500 hover:text-sky-600 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                View Publication
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
