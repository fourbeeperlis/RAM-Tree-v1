## 1. Architecture Design
```mermaid
flowchart LR
    A["React Frontend"] --> B["Route Layer"]
    B --> C["Page Components"]
    C --> D["Shared UI Components"]
    C --> E["Zustand UI State"]
    C --> F["Mock Data Modules"]
    D --> G["Tailwind Design Tokens"]
    F --> H["Static Demo Assets"]
```

## 2. Technology Description
- Frontend: React@18 + TypeScript + Vite + Tailwind CSS
- Routing: react-router-dom
- State Management: zustand
- Icons: lucide-react
- Animation: CSS transitions with lightweight motion patterns implemented in React components
- Data Strategy: local TypeScript mock data modules for people, branches, timeline events, and analytics
- Testing: Vitest + Testing Library
- Initialization Tool: vite-init using the `react-ts` template

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Homepage with premium brand story, KPI summary, feature highlights, and roadmap teaser |
| /search | Demo family search experience with filters and result cards |
| /profile/:personId | Individual profile page with identity, relationships, documents, and heritage panels |
| /tree/:personId | Interactive family tree view centered around one person |
| /branches | Family branch directory and branch storytelling overview |
| /timeline | Heritage timeline preview with migration and historical context |
| /analytics | Executive analytics dashboard preview |

## 4. API Definitions
No live backend API is included in the first demo implementation. All prototype content is driven by typed mock data so the website can be demonstrated quickly and consistently during bidding.

```ts
export type VerificationStatus = "verified" | "pending" | "review";

export interface PersonRecord {
  id: string;
  fullName: string;
  arabicName?: string;
  branchId: string;
  state: string;
  generation: number;
  birthYear: number;
  verified: VerificationStatus;
  roleLabel?: string;
  summary: string;
  avatar: string;
  parentIds: string[];
  spouseIds: string[];
  childIds: string[];
}

export interface BranchRecord {
  id: string;
  name: string;
  founder: string;
  origin: string;
  states: string[];
  population: number;
  generations: number;
  summary: string;
}

export interface TimelineEventRecord {
  id: string;
  year: number;
  title: string;
  category: string;
  location: string;
  description: string;
  relatedPersonIds: string[];
}

export interface DashboardMetric {
  id: string;
  label: string;
  value: string;
  delta: string;
  trend: "up" | "steady";
}
```

## 5. Server Architecture Diagram
No backend server is included in the demo scope. The production roadmap can later add a service layer for authentication, genealogy graph operations, verification workflows, archive metadata, and analytics pipelines.

## 6. Data Model
### 6.1 Data Model Definition
```mermaid
erDiagram
    PERSON ||--o{ PERSON_RELATION : "connects"
    PERSON }o--|| BRANCH : "belongs_to"
    PERSON ||--o{ TIMELINE_EVENT_PERSON : "appears_in"
    BRANCH ||--o{ TIMELINE_EVENT : "influences"
    DASHBOARD_METRIC ||--|| DASHBOARD_SERIES : "summarizes"

    PERSON {
        string id
        string fullName
        string arabicName
        string branchId
        string state
        int generation
        int birthYear
        string verified
    }

    PERSON_RELATION {
        string fromPersonId
        string toPersonId
        string relationType
    }

    BRANCH {
        string id
        string name
        string founder
        string origin
    }

    TIMELINE_EVENT {
        string id
        int year
        string title
        string category
        string location
    }

    TIMELINE_EVENT_PERSON {
        string eventId
        string personId
    }

    DASHBOARD_METRIC {
        string id
        string label
        string value
        string delta
    }

    DASHBOARD_SERIES {
        string id
        string metricId
        string label
        string value
    }
```

### 6.2 Data Definition Language
The first implementation uses local mock data instead of a database. The following logical entities guide future production expansion:
- `people`: person identity, lineage references, generation, branch, location, verification status
- `branches`: branch summary, founder, origin, state coverage, generation depth
- `relationships`: parent, child, spouse, sibling, and curated preview links
- `timelineEvents`: family milestones, migration stories, and historical context
- `dashboardMetrics`: executive KPI summary values and chart series

Recommended future persistence strategy:
- `people` indexed by `id`, `branchId`, `state`, `generation`
- `relationships` indexed by `fromPersonId`, `toPersonId`, `relationType`
- `timelineEvents` indexed by `year`, `category`, `location`
- `dashboardMetrics` materialized from verified records and historical assets

## 7. Implementation Notes
- Use a single shared layout with consistent navigation and section rhythm across all prototype pages
- Organize reusable elements under `src/components`, page entry files under `src/pages`, utilities under `src/utils`, and mock content under `src/data`
- Keep components focused and split large storytelling sections into smaller presentation components
- Use the provided `Rabithah.gif` logo as the primary brand asset
- Use the supplied poster only as proposal context, not as the main UI visual
- Build the UI as a high-fidelity prototype with realistic interactions, but no dependency on live services
