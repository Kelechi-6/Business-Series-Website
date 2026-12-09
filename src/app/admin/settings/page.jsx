import PageIntro from '../../components/admin/PageIntro';
import WebsiteSettingsForm from '../../components/admin/WebsiteSettingsForm';
import { getSettings } from '@/lib/actions/settings';

export default async function AdminSettingsPage() {
  const settings = await getSettings();

  return (
    <>
      <PageIntro description="Site identity, homepage copy, social links, contact details and search metadata." />
      <WebsiteSettingsForm settings={settings} />
    </>
  );
}
