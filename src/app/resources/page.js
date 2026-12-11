import { ArrowUpRight } from 'lucide-react';
import { getAuthor } from '../../../lib/data';
import { SiteFooter, SiteHeader } from '../components/site-shell';

export const metadata = { title: 'Resources & Insights', description: 'Short practical reflections, worksheets and supplementary resources to support your next business discussion.' };

export default async function ResourcesPage() {
  const author = await getAuthor();

  const resources = [
    {
      type: 'INSIGHT',
      title: 'Four questions before you change a business process',
      description: 'A short reflection for turning a business observation into an investigation.',
      linkText: 'Read the insight',
      linkHref: '/insights/four-questions-business-process'
    },
    {
      type: 'FREE RESOURCE',
      title: 'The business reflection worksheet',
      description: 'A free, simple worksheet to record one observation, the evidence you have and what you still need to check.',
      linkText: 'Get the resource',
      linkHref: '/resources/business-reflection-worksheet'
    }
  ];

  return (
    <>
      <SiteHeader author={author} />
      <main className="page-main">
        <section className="page-hero section-wrap">
          <span className="eyebrow">KEEP LEARNING. KEEP QUESTIONING.</span>
          <h1>Resources & insights</h1>
          <p>Short practical reflections, worksheets and supplementary resources to support your next business discussion.</p>
        </section>
        <section className="resources-section section-wrap">
          <div className="resources-grid">
            {resources.map((resource, index) => (
              <article key={index} className="resource-card">
                <span className="resource-type">{resource.type}</span>
                <h2>{resource.title}</h2>
                <p>{resource.description}</p>
                <a href={resource.linkHref} className="resource-link">
                  {resource.linkText} <ArrowUpRight size={16} />
                </a>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter author={author} />
    </>
  );
}
