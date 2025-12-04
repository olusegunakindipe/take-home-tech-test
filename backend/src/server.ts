import express from "express";
import cors from "cors";
import { positions } from "./data/portfolio";
import { computeSummary } from "./services/portfolioSummary";
import { PositionStatus } from "./types";

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

// Helper to validate status filter
function isValidStatus(status: string): status is PositionStatus {
  return status === "available" || status === "retired";
}

// GET /api/portfolio - Returns full list of positions
app.get("/api/portfolio", (req, res) => {
  res.json(positions);
});

// GET /api/portfolio/summary - Returns portfolio summary
// NOTE: Currently does not support filtering by status
//
// IMPORTANT: The 2-second delay below is intentional and MUST NOT be removed.
// This simulates a slow API response. Your task is to handle this gracefully
// in the frontend - do not remove or reduce this delay.
app.get("/api/portfolio/summary", async (req, res) => {
  // Intentional 2-second delay - DO NOT REMOVE OR MODIFY
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // Filter by status if provided
  const statusParam = req.query.status as string | undefined;
  let filteredPositions = positions;

  if (statusParam && isValidStatus(statusParam)) {
    filteredPositions = positions.filter((pos) => pos.status === statusParam);
  }

  const summary = computeSummary(filteredPositions);
  res.json(summary);
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
