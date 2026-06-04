import React from "react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F7F7F5] flex items-center justify-center p-4 font-sans antialiased text-[#1A1A1A]">
      <div className="w-full max-w-[380px] space-y-6">
        {children}
      </div>
    </div>
  );
}
