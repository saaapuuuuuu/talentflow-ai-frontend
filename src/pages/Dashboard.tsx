import StatCard from "../components/StatCard";

export default function Dashboard() {
  return (
    <>
      <h1 className="text-2xl font-semibold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard title="Total Candidates" value="124" />
        <StatCard title="Shortlisted" value="32" />
        <StatCard title="Interviews Scheduled" value="18" />
        <StatCard title="Open Jobs" value="6" />
      </div>
    </>
  );
}
