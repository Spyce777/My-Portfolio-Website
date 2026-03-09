import { getContent } from "@/lib/data";
import AdminProfileForm from "@/components/AdminProfileForm";

export default async function AdminProfilePage() {
  const { profile } = await getContent();

  return <AdminProfileForm initialProfile={profile} />;
}
