import { connectToDatabase } from "@/lib/mongodb";
import { FeatureFlag } from "@/models/FeatureFlag";

export default async function FlagsPage() {
  await connectToDatabase();
  const flags = await FeatureFlag.find().sort({ createdAt: -1 }).lean();

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Feature Flags</h1>
        <p className="text-gray-600 mt-2">
          Manage your feature flags here.
        </p>
      </div>

      <div className="overflow-x-auto rounded-lg border">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="px-4 py-3">Key</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Description</th>
              <th className="px-4 py-3">Enabled</th>
              <th className="px-4 py-3">Created At</th>
            </tr>
          </thead>
          <tbody>
            {flags.map((flag) => (
              <tr key={flag._id.toString()} className="border-t">
                <td className="px-4 py-3 font-mono text-sm">{flag.key}</td>
                <td className="px-4 py-3">{flag.name}</td>
                <td className="px-4 py-3">{flag.description}</td>
                <td className="px-4 py-3">
                  {flag.enabled ? "✅ On" : "❌ Off"}
                </td>
                <td className="px-4 py-3 text-sm text-gray-500">
                  {new Date(flag.createdAt).toLocaleString()}
                </td>
              </tr>
            ))}

            {flags.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                  No flags yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}