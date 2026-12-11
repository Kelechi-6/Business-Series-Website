import { ArrowUpRight, Download } from 'lucide-react';
import { getAuthor } from '../../../../lib/data';
import { SiteFooter, SiteHeader } from '../../components/site-shell';

export const metadata = { title: 'The Business Reflection Worksheet', description: 'A free, simple worksheet to record one observation, the evidence you have and what you still need to check.' };

export default async function ResourcePage() {
  const author = await getAuthor();

  return (
    <>
      <SiteHeader author={author} />
      <main className="page-main">
        <article className="resource-article section-wrap">
          <nav className="resource-breadcrumb">
            <a href="/">Home</a> <span>/</span> <a href="/resources">Resources</a> <span>/</span> <span>The business reflection worksheet</span>
          </nav>
          
          <div className="resource-header">
            <div className="resource-meta">
              <span className="resource-type">FREE RESOURCE</span>
              <span className="resource-date">2026-10-28</span>
            </div>
            <h1>The business reflection worksheet</h1>
            <p className="resource-intro">A free, simple worksheet to record one observation, the evidence you have and what you still need to check.</p>
            <p className="resource-author">By {author?.full_name || 'Timothy Madu'}</p>
          </div>
          
          <div className="resource-content">
            <p>This worksheet is designed to help you structure your thinking when you observe something in your business that you want to investigate further. It guides you through recording your observation, gathering evidence, and identifying gaps in your understanding.</p>
            
            <h2>How to use this worksheet</h2>
            <ol>
              <li>Print or download the worksheet</li>
              <li>Write down one specific observation about your business</li>
              <li>List the evidence you already have that supports this observation</li>
              <li>Identify what additional information you still need to gather</li>
              <li>Use this as a foundation for deeper investigation or process improvement</li>
            </ol>
            
            <h2>What's included</h2>
            <ul>
              <li>Space to record your business observation</li>
              <li>Section for documenting supporting evidence</li>
              <li>Area to identify information gaps</li>
              <li>Questions to guide your next steps</li>
            </ul>
            
            <div className="resource-disclaimer">
              <h3>Note</h3>
              <p>This worksheet is provided as a free resource for personal or business use. It may not be redistributed, sold, or used for commercial purposes without permission.</p>
            </div>
          </div>
          
          <div className="resource-download">
            <a href="/resources/business_reflection_worksheet.pdf" download className="download-button">
              <Download size={18} />
              Download the resource
            </a>
            <p className="download-note">PDF format • 1 page • Free download</p>
          </div>
        </article>
      </main>
      <SiteFooter author={author} />
    </>
  );
}
