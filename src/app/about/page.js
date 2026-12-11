import { ArrowUpRight, Phone } from 'lucide-react';
import { getAuthor } from '../../../lib/data';
import { SiteFooter, SiteHeader } from '../components/site-shell';


export const metadata = { title: 'About', description: 'Learn about the author, their background, and the ideas behind the books.' };


export default async function AboutPage() {
  const author = await getAuthor();
  const sections = [
    ['The beginning', author.writing_journey],
    ['A life of learning', author.education],
    ['Work & practice', author.professional_background],
    ['Milestones', author.achievements],
    ['A note to readers', author.philosophy]
  ].filter(([, content]) => content);

  const socials = Object.entries(author.social_links || {}).filter(([, value]) => value);

  return (
    <>
      <SiteHeader author={author} />
      <main className="page-main">
        <section className="about-hero section-wrap">
          <div>
            <span className="eyebrow">The person behind the pages</span>
            <h1>{author.full_name || 'An author\'s story'}<br /><em>{author.tagline || 'in their own words.'}</em></h1>
            <p>{author.biography || 'A thoughtful life of learning, writing, and paying attention. The author profile is being prepared.'}</p>
          </div>
          <div className="about-portrait">
            <img src={author.profile_image_url || '/images/editorial-still-life.png'} alt={author.profile_image_url ? `Portrait of ${author.full_name}` : 'An editorial book in a quiet writing space'} />
            <span className="portrait-caption">{author.full_name || 'The author'}<br /><small>{author.location || 'Author'}</small></span>
          </div>
        </section>
        {sections.length > 0 ? (
          <section className="about-timeline section-wrap">
            {sections.map(([title, content], index) => (
              <article key={title}>
                <span className="timeline-count">0{index + 1}</span>
                <div>
                  <h2>{title}</h2>
                  <p>{content}</p>
                </div>
              </article>
            ))}
          </section>
        ) : (
          <section className="about-note section-wrap">
            <span className="eyebrow">About the Author</span>
            <h2>Timothy Madu</h2>
            <div style={{ fontSize: '1.125rem', lineHeight: '1.7' }}>
              <p>Timothy Madu is a business owner, entrepreneur and author based in Yenagoa, Bayelsa State, Nigeria. He owns KC TIMO AUTOMOBILES. His Business Playbook Series focuses on practical questions about customer experience, revenue opportunities and business improvement.</p>
              <p>The series is written for entrepreneurs, founders, owners, managers, consultants and professionals who want a structured way to examine business challenges.</p>
            </div>
          </section>
        )}
        <section className="about-connect section-wrap">
          <div>
            <span className="eyebrow">Stay connected</span>
            <h2>Let's keep<br /><em>in touch.</em></h2>
          </div>
          <div className="social-links">
            {author.email && <a href={`mailto:${author.email}`}>{author.email}<ArrowUpRight size={15} /></a>}
            {author.phone_number && <a href={`https://wa.me/${author.phone_number.replace(/\D/g, '')}`} target="_blank" rel="noreferrer"><Phone size={15} /> WhatsApp<ArrowUpRight size={15} /></a>}
            {socials.map(([label, href]) => (
              <a key={label} href={href.startsWith('http') ? href : `https://${href}`} target="_blank" rel="noreferrer">{label}<ArrowUpRight size={15} /></a>
            ))}
            {!author.email && !author.phone_number && !socials.length && <a href="/contact">Send a note<ArrowUpRight size={15} /></a>}
          </div>
        </section>
      </main>
      <SiteFooter author={author} />
    </>
  );
}
