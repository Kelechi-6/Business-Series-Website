import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { getAuthor } from '../../../lib/data';
import { SiteFooter, SiteHeader } from '../components/site-shell';
import ContactForm from '../components/contact-form';


export const metadata = { title: 'Contact', description: 'Get in touch with the author about books, events, and other enquiries.' };


export const instant = false;

export default async function ContactPage({ searchParams }) {
  const [author, params] = await Promise.all([getAuthor(), searchParams]);
  return (
    <>
      <SiteHeader author={author} />
      <main className="page-main">
        <section className="contact-page section-wrap">
          <div className="contact-intro">
            <span className="eyebrow">The conversation begins here</span>
            <h1>Send a<br /><em>little note.</em></h1>
            <p>Questions about a book, a collaboration in mind, or just want to share a thought? We’d love to hear from you.</p>
            <div className="contact-details">
            {author?.email ? <a href={`mailto:${author.email}`}><Mail size={16} /><span><small>Email</small>{author.email}</span><ArrowUpRight size={15} /></a> : <span>No email available</span>}
              {author?.phone ? <a href={`tel:${author.phone}`}><Phone size={16} /><span><small>Phone</small>{author.phone}</span><ArrowUpRight size={15} /></a> : <span>No phone available</span>}
              {author?.location ? <div><MapPin size={16} /><span><small>Based in</small>{author.location}</span></div> : <span>No location available</span>}
              {!author?.email && !author?.phone && <div className="contact-private-note">Please use the form to get in touch. Contact details will appear here when available.</div>}
            </div>
          </div>
          <div className="contact-form-wrap">
            <div className="contact-form-heading">
              <span className="eyebrow">Write to us</span>
              <h2>We’re listening.</h2>
            </div>
            <ContactForm defaultSubject={params?.subject || ''} />
          </div>
        </section>
        <div className="contact-bottom section-wrap">
          <span>We usually respond within a few working days.</span>
          <Link href="/books">Explore the books <ArrowUpRight size={14} /></Link>
        </div>
      </main>
      <SiteFooter author={author} />
    </>
  );
}
