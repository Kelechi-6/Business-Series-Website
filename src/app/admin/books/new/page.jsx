import BookForm from '../../../components/admin/BookForm';
import PageIntro from '../../../components/admin/PageIntro';

export default function AdminNewBookPage() {
  return (
    <>
      <PageIntro description="Add a title to your catalogue. You can publish it now or keep it as a draft." />
      <BookForm />
    </>
  );
}
