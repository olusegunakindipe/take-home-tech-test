import { useState, useMemo } from "react";
import { PositionStatus } from "@/types/portfolio";
import { PositionsTable } from "@/components/PositionsTable";
import { PortfolioSummary as PortfolioSummaryComponent } from "@/components/PortfolioSummary";
import { usePositions } from "@/hooks/use-portfolio";
import { usePortfolioSummary } from "@/hooks/use-portfolio-summary";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

const Index = () => {
  const [statusFilter, setStatusFilter] = useState<PositionStatus | "all">(
    "all"
  );

  const { positions, isLoading: isLoadingPositions } = usePositions();
  const {
    summary,
    isLoading: isLoadingSummary,
    error: summaryError,
  } = usePortfolioSummary(statusFilter);

  // Filter positions based on statusFilter
  const filteredPositions = useMemo(
    () =>
      statusFilter === "all"
        ? positions
        : positions.filter((pos) => pos.status === statusFilter),
    [positions, statusFilter]
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Carbon Portfolio</h1>
          <p className="text-muted-foreground">
            Manage and track your carbon credit positions
          </p>
        </div>

        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">Summary</h2>
              <div className="flex items-center gap-2">
                <Label
                  htmlFor="status-filter"
                  className="text-sm text-muted-foreground"
                >
                  Filter:
                </Label>
                <Select
                  value={statusFilter}
                  onValueChange={(value) =>
                    setStatusFilter(value as PositionStatus | "all")
                  }
                  disabled={isLoadingSummary}
                >
                  <SelectTrigger id="status-filter" className="w-[180px]">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="available">Available</SelectItem>
                    <SelectItem value="retired">Retired</SelectItem>
                  </SelectContent>
                </Select>
                {statusFilter !== "all" && (
                  <Badge variant="secondary" className="ml-2">
                    {statusFilter}
                  </Badge>
                )}
              </div>
            </div>
            <PortfolioSummaryComponent
              summary={summary}
              isLoading={isLoadingSummary}
              error={summaryError}
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">Positions</h2>
              {statusFilter !== "all" && (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">
                    Showing:
                  </span>
                  <Badge variant="outline">{statusFilter}</Badge>
                  <span className="text-sm text-muted-foreground">
                    ({filteredPositions.length} position
                    {filteredPositions.length !== 1 ? "s" : ""})
                  </span>
                </div>
              )}
            </div>
            {isLoadingPositions ? (
              <div className="text-center py-8 text-muted-foreground">
                Loading positions...
              </div>
            ) : filteredPositions.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No positions found
              </div>
            ) : (
              <PositionsTable positions={filteredPositions} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
