import { Suspense } from "react";
import InvitationPage from "./InvitationPage";

const Page = () => {
  return (
    <Suspense fallback={<div>Loading invitation...</div>}>
      <InvitationPage />
    </Suspense>
  );
};

export default Page;