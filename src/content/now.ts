/**
 * "Currently building" — the living log on the homepage.
 *
 * Kept as plain data so entries can be added, retired, or reordered without
 * touching any layout code. Only list work that actually exists.
 */

export type NowStatus = "building" | "exploring" | "reading";

export type NowEntry = {
  status: NowStatus;
  title: string;
  note: string;
  tags: string[];
  /** Internal or external link, when there is somewhere to go. */
  href?: string;
};

export const nowMeta = {
  updatedLabel: "Last updated · Nov 2026",
  intro:
    "A rolling log of what is on the bench right now — active builds, threads I am pulling on, and things I am reading my way through.",
};

export const nowEntries: NowEntry[] = [
  {
    status: "building",
    title: "Kiroku",
    note: "Reconstructing developer timelines from scattered GitHub signals. The interesting work is in the data shaping layer: turning raw events into blocks that feel like real work sessions without overclaiming.",
    tags: ["Next.js", "Supabase", "Go"],
    href: "/projects/kiroku",
  },
  {
    status: "building",
    title: "KubeHalo",
    note: "A Kubernetes autoscaling control plane — ScalePolicy CRDs, Prometheus-backed scaling decisions, and controller internals built from scratch with client-go.",
    tags: ["Go", "Kubernetes", "Prometheus"],
    href: "/projects/kubehalo",
  },
  {
    status: "building",
    title: "StreamiX",
    note: "Keeping the transcoding pipeline honest under load: job queues, worker fleets, fault tolerance, and containerized FFmpeg that behaves in production.",
    tags: ["Go", "RabbitMQ", "FFmpeg"],
    href: "/projects/streamix",
  },
  {
    status: "exploring",
    title: "Kubernetes and CNCF internals",
    note: "Reconciliation loops, policy engines, and the controller patterns behind the projects I contribute to — Kyverno, Project Contour, Meshery.",
    tags: ["Controllers", "Policy-as-Code", "Observability"],
  },
  {
    status: "reading",
    title: "Systems papers, on a slow loop",
    note: "Raft timeouts in practice, Dynamo's conflict resolution, GFS and MapReduce, BigTable compaction — read, implemented, and written up as notes.",
    tags: ["Consensus", "Storage", "Replication"],
    href: "/papershelf",
  },
];
