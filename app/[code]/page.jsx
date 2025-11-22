"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";

export default function RedirectPage() {
  const params = useParams();
  const code = params.code;

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

  useEffect(() => {
    if (code) {
      // Redirect through the API
      window.location.href = `${API_URL}/url/${code}`;
    }
  }, [code, API_URL]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Redirecting...</p>
      </div>
    </div>
  );
}
