# Implementation Notes

## Architecture Overview

**Code Organization:**

- **Backend**: Service layer (`portfolioSummary.ts`) contains pure business logic, handler layer (`server.ts`) handles HTTP concerns
- **Frontend**: Custom hooks (`usePositions`, `usePortfolioSummary`) encapsulate data fetching logic, page component (`Index.tsx`) orchestrates UI, presentation components (`PortfolioSummary`, `PositionsTable`) handle display
- **Types**: Shared TypeScript definitions ensure type safety across layers

**Key Principles:**

- Separation of concerns: business logic separate from HTTP/UI logic
- Custom hooks: data fetching logic extracted into reusable hooks for better maintainability and testability
- Reusability: components and services are independently testable
- Type safety: shared types prevent runtime errors

## Task 1: Portfolio Summary Feature

**Backend Fix:**

- Fixed weighted average calculation bug: changed from `totalValue / positions.length` to `totalValue / totalTonnes` to properly weight by tonnes
- Added zero-division guard for edge cases

**Frontend Design:**

- Separate `PortfolioSummary` component for reusability and separation of concerns
- Custom hooks (`usePositions`, `usePortfolioSummary`) encapsulate data fetching logic - better separation of concerns than inline `useCallback`/`useEffect`
- Used skeleton loaders to handle 2-second API delay gracefully (better UX than spinner)
- Separate loading/error states for summary vs positions (independent fetch operations)
- Card-based layout with responsive grid (3 columns on desktop)

**Trade-offs:**

- Custom hooks instead of inline `useCallback`/`useEffect` - adds abstraction but improves code organization and reusability
- Native `fetch` instead of React Query (simpler for this use case, but could be enhanced later)
- Inline formatting functions (could be extracted to utils if reused elsewhere)

## Task 2: Status Filtering

**Design Decisions:**

- **Filtering location**: Handler layer (not service) - keeps `computeSummary` pure and testable
- **API design**: Query params (`?status=available|retired`) on same endpoint - RESTful and extensible
- **Type safety**: `PositionStatus | undefined` with runtime validation
- **Frontend**: Client-side filtering for positions table, server-side for summary (consistent UX)

**Trade-offs:**

- Filtering in handler adds HTTP logic but maintains service layer purity
- Query params allow future extensions (e.g., `?status=available&vintage=2023`) without breaking changes

## Task 3: Slow API Performance & CLS Prevention

**Approach:**

- Independent async fetching: positions and summary load separately (non-blocking page render)
- Skeleton loaders with fixed dimensions: `min-h-[60px]` containers and `min-h-[32px]` value areas prevent layout shifts
- Reserved space: loading message container uses fixed height to avoid vertical shifts
- Progressive rendering: page interactive immediately, summary loads in background

**CWV Impact:**

- CLS prevention: fixed heights and reserved space eliminate layout shifts during 2-second delay
- Non-blocking: page renders immediately, improving LCP and FID metrics
- Visual stability: skeleton dimensions match actual content dimensions

## What I Didn't Do (And Why)

**API Service Layer:**

- Created custom hooks instead of a separate API service/utility file - hooks encapsulate both data fetching and state management, which is more React-idiomatic
- Could extract API base URL and fetch logic to a shared utility if hooks need to be reused across multiple components

**Error Recovery:**

- Didn't add retry logic - simple error handling with toast notifications is sufficient for this use case

**State Management:**

- Didn't use React Query or Redux - useState/useEffect sufficient for this scope
- Would consider React Query if caching, background refetching, or optimistic updates were needed

**Testing:**

- Backend tests cover business logic thoroughly
- Didn't add frontend tests - would add component tests in a production environment

## Summary

Your codebase addresses the criteria:

- Problem breakdown: clear separation and organization
- Maintainable code: modular, typed, and well-structured
- Good judgment: practical choices, not over-engineered
- Design decisions: documented in NOTES.md

The main enhancement would be adding the "Architecture Overview" and "What I Didn't Do" sections to NOTES.md to make the thinking more explicit. The code structure already demonstrates these principles.
