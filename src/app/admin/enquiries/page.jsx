import EnquiriesTable from '../../components/admin/EnquiriesTable';
import PageIntro from '../../components/admin/PageIntro';
import { getEnquiries } from '@/lib/actions/enquiries';

export default async function AdminEnquiriesPage() {
  const enquiries = await getEnquiries();

  const formattedEnquiries = enquiries.map((enquiry) => ({
    id: String(enquiry.id),
    name: enquiry.name,
    email: enquiry.email,
    subject: enquiry.subject,
    message: enquiry.message,
    receivedAt: enquiry.created_at,
    isRead: enquiry.is_read || false,
  }));

  return (
    <>
      <PageIntro description="Messages sent through your website contact form." />
      <EnquiriesTable initialEnquiries={formattedEnquiries} />
    </>
  );
}
