
"use client";

import { useState } from "react";

export default function ApiTestPage() {
  const [apiUrl, setApiUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  async function testConnection() {
    setLoading(true);
    setResult(null);

    try {
      const baseUrl = apiUrl.trim().replace(/\/+$/, "");

      if (!baseUrl) {
        throw new Error("Please enter your Laravel API URL.");
      }

      const response = await fetch(
        `${baseUrl}/api/v1/register`,
        {
          method: "OPTIONS",
          headers: {
            Accept: "application/json",
          },
        }
      );

      setResult({
        success: response.ok,
        status: response.status,
        message: `Server responded with status ${response.status}`,
      });
    } catch (error) {
      setResult({
        success: false,
        message: error.message,
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-xl rounded-xl bg-white p-8 shadow">
        <h1 className="mb-2 text-2xl font-bold">
          Laravel API Tester
        </h1>

        <p className="mb-6 text-sm text-gray-500">
          Test your Laravel backend connection.
        </p>

        <label className="mb-2 block text-sm font-medium">
          Laravel Base URL
        </label>

        <input
          type="url"
          value={apiUrl}
          onChange={(e) => setApiUrl(e.target.value)}
          placeholder="https://your-domain.com"
          className="mb-4 w-full rounded-lg border p-3"
        />

        <button
          onClick={testConnection}
          disabled={loading}
          className="w-full rounded-lg bg-black p-3 text-white disabled:opacity-50"
        >
          {loading ? "Testing..." : "Test API Connection"}
        </button>

        {result && (
          <div className="mt-6 rounded-lg bg-gray-100 p-4">
            <h2 className="font-semibold">
              {result.success ? "Response received" : "Connection issue"}
            </h2>

            <p className="mt-2 text-sm">
              {result.message}
            </p>

            {result.status && (
              <p className="mt-1 text-sm">
                HTTP Status: {result.status}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
