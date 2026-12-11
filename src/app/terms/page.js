import { getAuthor } from '../../../lib/data';
import { SiteFooter, SiteHeader } from '../components/site-shell';


export const metadata = { title: 'Website Terms', description: 'Terms and conditions for using this website.' };


export default async function TermsPage() {
  const author = await getAuthor();

  return (
    <>
      <SiteHeader author={author} />
      <main className="page-main">
        <section className="page-hero section-wrap">
          <span className="eyebrow">Rules of engagement</span>
          <h1>Website<br /><em>Terms.</em></h1>
          <p>Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </section>
        <section className="section-wrap legal-content" style={{ maxWidth: '800px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <article>
              <h2>Introduction</h2>
              <p>Welcome to the website of {author?.full_name || 'Timothy Madu'}. By accessing and using this website, you agree to comply with these terms and conditions. If you do not agree with these terms, please do not use this website.</p>
            </article>

            <article>
              <h2>Use of the Website</h2>
              <p>You may use this website for personal, non-commercial purposes. You agree not to:</p>
              <ul>
                <li>Use the website for any illegal or unauthorized purpose</li>
                <li>Attempt to gain unauthorized access to any part of the website</li>
                <li>Interfere with or disrupt the website or servers connected to the website</li>
                <li>Reproduce, duplicate, copy, or exploit any portion of the website without permission</li>
              </ul>
            </article>

            <article>
              <h2>Intellectual Property</h2>
              <p>All content on this website, including text, graphics, logos, images, and software, is the property of {author?.full_name || 'Timothy Madu'} or its content suppliers and is protected by intellectual property laws. Unauthorized use of this content may violate copyright, trademark, and other laws.</p>
            </article>

            <article>
              <h2>Book Content</h2>
              <p>Books and related materials available on this website are protected by copyright. You may purchase and read these materials for personal use, but you may not reproduce, distribute, or create derivative works without explicit permission.</p>
            </article>

            <article>
              <h2>External Links</h2>
              <p>This website may contain links to third-party websites. We are not responsible for the content, privacy policies, or practices of any third-party sites. We encourage you to review the terms and conditions of any website you visit.</p>
            </article>

            <article>
              <h2>Limitation of Liability</h2>
              <p>We strive to keep the website accurate and up-to-date, but we make no representations about the completeness, reliability, or accuracy of the information. In no event shall we be liable for any loss or damage arising from the use of this website.</p>
            </article>

            <article>
              <h2>Privacy</h2>
              <p>Your use of this website is also governed by our Privacy Policy, which explains how we collect, use, and protect your personal information.</p>
            </article>

            <article>
              <h2>Changes to These Terms</h2>
              <p>We reserve the right to modify these terms at any time. Changes will be posted on this page with an updated revision date. Your continued use of the website after any changes constitutes acceptance of the new terms.</p>
            </article>

            <article>
              <h2>Contact Us</h2>
              <p>If you have questions about these terms, please contact us at {author?.email ? <a href={`mailto:${author.email}`} style={{ color: 'var(--accent)' }}>{author.email}</a> : 'via our contact form'}.</p>
            </article>
          </div>
        </section>
      </main>
      <SiteFooter author={author} />
    </>
  );
}
