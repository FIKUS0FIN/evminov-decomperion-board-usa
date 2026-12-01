import { WebsiteLayout } from "@/components/layout/WebsiteLayout";
import { NotFoundAutoRedirect } from "@/components/ui/NotFoundAutoRedirect";

export default function NotFound() {
  return (
    <WebsiteLayout lang="en" showBreadcrumbs={false}>
      <NotFoundAutoRedirect />
    </WebsiteLayout>
  );
}
