interface StatCardProps {
  title: string;
  value: string;
  change: string;
  positive: boolean;
}

export default function StatCard({
  title,
  value,
  change,
  positive,
}: StatCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-card p-6">
      <p className="text-sm text-muted-foreground mb-1">{title}</p>
      <p className="text-2xl font-bold text-foreground mb-2">{value}</p>
      <span
        className={`text-sm font-medium ${
          positive ? "text-status-success" : "text-status-error"
        }`}
      >
        {change} from last month
      </span>
    </div>
  );
}
