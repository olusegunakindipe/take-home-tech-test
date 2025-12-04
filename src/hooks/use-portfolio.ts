import { useState, useEffect } from "react";
import { Position } from "@/types/portfolio";
import { useToast } from "@/hooks/use-toast";

const API_BASE_URL = "http://localhost:4000/api";

export function usePositions() {
  const [positions, setPositions] = useState<Position[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchPositions = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(`${API_BASE_URL}/portfolio`);
        if (!response.ok) throw new Error("Failed to fetch positions");
        const data = await response.json();
        setPositions(data);
      } catch (error) {
        toast({
          title: "Error",
          description:
            "Failed to load portfolio positions. Make sure the backend is running.",
          variant: "destructive",
        });
        console.error("Error fetching positions:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPositions();
  }, [toast]);

  return { positions, isLoading };
}
