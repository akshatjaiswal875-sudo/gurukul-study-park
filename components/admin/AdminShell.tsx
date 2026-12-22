import React, { Suspense } from "react";
import { redirect } from "next/navigation";
import { getAdminSession, type AdminSessionPayload } from "@/lib/auth/session";
import { AdminSidebar } from "./AdminSidebar";

async function AuthenticatedAdminFrame({
  children,
}: {
  children: (session: AdminSessionPayload) => React.ReactNode;
}) {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#FFF9F0] lg:flex-row">
      <AdminSidebar adminName={session.name} adminEmail={session.email} />
      <main className="flex-1 p-4 sm:p-6 lg:p-10">{children(session)}</main>
    </div>
  );
}

export function AdminShell({
  children,
}: {
  children: (session: AdminSessionPayload) => React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#FFF9F0] text-[#102A43]">
          <p className="font-display text-base font-bold">
            Verifying administrator session...
          </p>
        </div>
      }
    >
      <AuthenticatedAdminFrame>{children}</AuthenticatedAdminFrame>
    </Suspense>
  );
}
