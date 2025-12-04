import { useState, useEffect } from "react";
import { PortfolioSummary, PositionStatus } from "@/types/portfolio";
import { useToast } from "@/hooks/use-toast";

const API_BASE_URL = "http://localhost:4000/api";

export function usePortfolioSummary(statusFilter: PositionStatus | "all") {
  const [summary, setSummary] = useState<PortfolioSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const url =
          statusFilter === "all"
            ? `${API_BASE_URL}/portfolio/summary`
            : `${API_BASE_URL}/portfolio/summary?status=${statusFilter}`;
        const response = await fetch(url);
        if (!response.ok) throw new Error("Failed to fetch portfolio summary");
        const data = await response.json();
        setSummary(data);
      } catch (error) {
        const errorMessage =
          "Failed to load portfolio summary. Make sure the backend is running.";
        setError(errorMessage);
        toast({
          title: "Error",
          description: errorMessage,
          variant: "destructive",
        });
        console.error("Error fetching summary:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSummary();
  }, [statusFilter, toast]);

  return { summary, isLoading, error };
}
