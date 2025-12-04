import { PortfolioSummary as PortfolioSummaryType } from "@/types/portfolio";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

interface PortfolioSummaryProps {
  summary: PortfolioSummaryType | null;
  isLoading: boolean;
  error: string | null;
}

export function PortfolioSummary({
  summary,
  isLoading,
  error,
}: PortfolioSummaryProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(value);
  };

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(value);
  };

  if (error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Portfolio Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-destructive">{error}</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Portfolio Summary</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Reserve space for loading message to prevent CLS */}
        <div className="h-5 mb-4">
          {isLoading && (
            <div className="text-xs text-muted-foreground">
              Calculating summary...
            </div>
          )}
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="min-h-[60px]">
            <div className="text-sm font-medium text-muted-foreground mb-1">
              Total Tonnes
            </div>
            {isLoading ? (
              <Skeleton className="h-8 w-full max-w-[120px]" />
            ) : (
              <div className="text-2xl font-bold min-h-[32px] flex items-center">
                {formatNumber(summary?.totalTonnes ?? 0)}
              </div>
            )}
          </div>
          <div className="min-h-[60px]">
            <div className="text-sm font-medium text-muted-foreground mb-1">
              Total Value
            </div>
            {isLoading ? (
              <Skeleton className="h-8 w-full max-w-[140px]" />
            ) : (
              <div className="text-2xl font-bold min-h-[32px] flex items-center">
                {formatCurrency(summary?.totalValue ?? 0)}
              </div>
            )}
          </div>
          <div className="min-h-[60px]">
            <div className="text-sm font-medium text-muted-foreground mb-1">
              Average Price/Tonne
            </div>
            {isLoading ? (
              <Skeleton className="h-8 w-full max-w-[140px]" />
            ) : (
              <div className="text-2xl font-bold min-h-[32px] flex items-center">
                {formatCurrency(summary?.averagePricePerTonne ?? 0)}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
