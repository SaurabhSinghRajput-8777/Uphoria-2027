import Lost from '@/components/Lost';
import SiteLayout from './(site)/layout';

export default function NotFound() {
  return (
    <SiteLayout>
      <Lost title="This page isn’t here." text="The address may be wrong, or the page has moved." />
    </SiteLayout>
  );
}
