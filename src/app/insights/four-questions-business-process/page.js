import { ArrowUpRight } from 'lucide-react';
import { getAuthor } from '../../../../lib/data';
import { SiteFooter, SiteHeader } from '../../components/site-shell';

export const metadata = { title: 'Four Questions Before You Change a Business Process', description: 'A short reflection for turning a business observation into an investigation.' };

export default async function InsightPage() {
  const author = await getAuthor();

  return (
    <>
      <SiteHeader author={author} />
      <main className="page-main">
        <article className="insight-article section-wrap">
          <a href="/resources" className="insight-back-link">
            <ArrowUpRight size={14} style={{ transform: 'rotate(-90deg)' }} /> Back to resources
          </a>
          <span className="insight-type">INSIGHT</span>
          <h1>Four questions before you change a business process</h1>
          <p className="insight-intro">A short reflection for turning a business observation into an investigation.</p>
          
          <div className="insight-content">
            <p>Before you decide to change a business process, take a moment to pause and ask yourself four fundamental questions. These questions will help you move from a simple observation to a thoughtful investigation.</p>
            
            <h2>1. What exactly is happening?</h2>
            <p>Before you can fix anything, you need to understand what's actually occurring. Not what you think is happening, but what is demonstrably happening. Look for data, patterns, and concrete evidence rather than assumptions.</p>
            
            <h2>2. Why does it matter?</h2>
            <p>Not every observation requires action. Some friction is normal. Some processes work "well enough." Ask yourself why this particular observation matters to your business goals, customer experience, or bottom line.</p>
            
            <h2>3. What evidence do you have?</h2>
            <p>What data supports your observation? Customer complaints? Time tracking? Revenue metrics? Gather your evidence before proposing solutions. This will help you distinguish between a real problem and a perceived one.</p>
            
            <h2>4. What do you still need to check?</h2>
            <p>What gaps remain in your understanding? What additional information would help you make a better decision? Recognizing what you don't know is as important as knowing what you do know.</p>
            
            <div className="insight-summary">
              <h3>Key Takeaway</h3>
              <p>These four questions create a simple framework for turning everyday observations into structured investigations. They help you avoid knee-jerk reactions and ensure that any process change is based on evidence and aligned with business objectives.</p>
            </div>
          </div>
        </article>
      </main>
      <SiteFooter author={author} />
    </>
  );
}
