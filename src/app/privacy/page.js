import { getAuthor } from '../../../lib/data';
import { SiteFooter, SiteHeader } from '../components/site-shell';


export const metadata = { title: 'Privacy Policy', description: 'Learn about how we collect, use, and protect your personal information.' };


export default async function PrivacyPage() {
  const author = await getAuthor();

  return (
    <>
      <SiteHeader author={author} />
      <main className="page-main">
        <section className="page-hero section-wrap">
          <span className="eyebrow">Your privacy matters</span>
          <h1>Privacy<br /><em>Policy.</em></h1>
          <p>Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </section>
        <section className="section-wrap legal-content" style={{ maxWidth: '800px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <article>
              <h2>Introduction</h2>
              <p>At {author?.full_name || 'Timothy Madu'}, we respect your privacy and are committed to protecting your personal data. This privacy policy explains how we collect, use, and safeguard your information when you visit our website.</p>
            </article>

            <article>
              <h2>Information We Collect</h2>
              <p>We may collect the following types of information:</p>
              <ul>
                <li><strong>Contact Information:</strong> Name, email address, and other details you provide when contacting us through our contact form.</li>
                <li><strong>Usage Data:</strong> Information about how you use our website, including IP address, browser type, and pages visited.</li>
                <li><strong>Cookies:</strong> We use cookies to enhance your browsing experience and analyze site traffic.</li>
              </ul>
            </article>

            <article>
              <h2>How We Use Your Information</h2>
              <p>We use your information to:</p>
              <ul>
                <li>Respond to your enquiries and provide customer support</li>
                <li>Improve our website and services</li>
                <li>Send you updates about new books, events, or content (with your consent)</li>
                <li>Analyze website usage patterns for optimization</li>
              </ul>
            </article>

            <article>
              <h2>Data Protection</h2>
              <p>We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.</p>
            </article>

            <article>
              <h2>Third-Party Services</h2>
              <p>We may use third-party services to help operate our website, including hosting providers and analytics tools. These services have access to your information only to perform specific tasks on our behalf and are obligated not to disclose or use it for any other purpose.</p>
            </article>

            <article>
              <h2>Your Rights</h2>
              <p>You have the right to:</p>
              <ul>
                <li>Access the personal data we hold about you</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your personal data</li>
                <li>Opt out of marketing communications</li>
              </ul>
            </article>

            <article>
              <h2>Contact Us</h2>
              <p>If you have questions about this privacy policy or your personal data, please contact us at {author?.email ? <a href={`mailto:${author.email}`} style={{ color: 'var(--accent)' }}>{author.email}</a> : 'via our contact form'}.</p>
            </article>
          </div>
        </section>
      </main>
      <SiteFooter author={author} />
    </>
  );
}
