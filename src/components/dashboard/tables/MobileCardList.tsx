import { ReactNode } from "react";

export interface CardField<T> {
  label: string;
  value: (item: T) => ReactNode;
  className?: string;
}

interface MobileCardListProps<T> {
  data: T[];
  title: (item: T) => ReactNode;
  subtitle?: (item: T) => ReactNode;
  fields: CardField<T>[];
  actions?: (item: T) => ReactNode;
  keyExtractor: (item: T) => string;
  emptyState?: ReactNode;
}

export default function MobileCardList<T>({
  data,
  title,
  subtitle,
  fields,
  actions,
  keyExtractor,
  emptyState,
}: MobileCardListProps<T>) {
  if (data.length === 0 && emptyState) {
    return <>{emptyState}</>;
  }

  return (
    <div className="md:hidden space-y-4">
      {data.map((item) => (
        <div key={keyExtractor(item)} className="bg-white rounded-xl shadow-card p-4">
          {/* Header */}
          {(title !== undefined || subtitle !== undefined) && (
            <div className="mb-3">
              {title !== undefined && <div className="font-medium text-foreground">{title(item)}</div>}
              {subtitle !== undefined && <div className="text-sm text-muted-foreground">{subtitle(item)}</div>}
            </div>
          )}

          {/* Fields */}
          <div className="grid grid-cols-2 gap-2 mb-3 text-sm">
            {fields.map((field, index) => (
              <div key={index} className={field.className}>
                <span className="text-muted-foreground">{field.label}:</span>
                <span className="ml-1 text-foreground">{field.value(item)}</span>
              </div>
            ))}
          </div>

          {/* Actions */}
          {actions && (
            <div className="flex items-center gap-2 pt-3 border-t border-border">
              {actions(item)}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
