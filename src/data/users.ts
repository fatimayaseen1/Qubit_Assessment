export type UserRole = "admin" | "manager" | "member";
export type UserStatus = "active" | "invited" | "suspended";

export type ManagedUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  store: string;
  /** ISO date (YYYY-MM-DD). */
  joined: string;
};

export const userRoles: { value: UserRole; label: string; description: string }[] = [
  { value: "admin", label: "Admin", description: "Full access, manages the team" },
  { value: "manager", label: "Manager", description: "Runs a store and its stock" },
  { value: "member", label: "Member", description: "Views their store's sales" },
];

export const userStatuses: { value: UserStatus; label: string }[] = [
  { value: "active", label: "Active" },
  { value: "invited", label: "Invited" },
  { value: "suspended", label: "Suspended" },
];

export const stores = ["Paris Flagship", "London Soho", "Dubai Mall", "Toronto Yorkville", "Online store"] as const;

/** Seed data for the mock users API. */
export const seedUsers: ManagedUser[] = [
  { id: "u01", name: "Sofia Martinez", email: "sofia@rougeatelier.com", role: "admin", status: "active", store: "Online store", joined: "2024-03-12" },
  { id: "u02", name: "Hannah Lee", email: "hannah.lee@glowdesk.io", role: "manager", status: "active", store: "Paris Flagship", joined: "2024-05-02" },
  { id: "u03", name: "Amara Okafor", email: "amara@bloombeauty.co", role: "manager", status: "active", store: "London Soho", joined: "2024-06-18" },
  { id: "u04", name: "Zara Ahmed", email: "zara.ahmed@aurastudio.com", role: "member", status: "active", store: "Dubai Mall", joined: "2024-07-09" },
  { id: "u05", name: "Chloé Dubois", email: "chloe@lumiere.fr", role: "admin", status: "active", store: "Paris Flagship", joined: "2024-02-21" },
  { id: "u06", name: "Priya Nair", email: "priya.nair@velvetco.com", role: "member", status: "invited", store: "Online store", joined: "2026-11-24" },
  { id: "u07", name: "Maya Chen", email: "maya.chen@glowdesk.io", role: "member", status: "active", store: "Toronto Yorkville", joined: "2025-01-14" },
  { id: "u08", name: "Léa Fontaine", email: "lea.fontaine@glowdesk.io", role: "member", status: "active", store: "Paris Flagship", joined: "2025-02-03" },
  { id: "u09", name: "Emily Carter", email: "emily.carter@glowdesk.io", role: "manager", status: "suspended", store: "London Soho", joined: "2024-09-27" },
  { id: "u10", name: "Aisha Rahman", email: "aisha.rahman@glowdesk.io", role: "manager", status: "active", store: "Dubai Mall", joined: "2024-10-11" },
  { id: "u11", name: "Noor Malik", email: "noor.malik@glowdesk.io", role: "member", status: "active", store: "Online store", joined: "2025-03-22" },
  { id: "u12", name: "Sara Lindqvist", email: "sara.l@glowdesk.io", role: "member", status: "invited", store: "London Soho", joined: "2026-11-29" },
  { id: "u13", name: "Olivia Brooks", email: "olivia.brooks@glowdesk.io", role: "member", status: "active", store: "Toronto Yorkville", joined: "2025-04-08" },
  { id: "u14", name: "Yasmin Haddad", email: "yasmin.h@glowdesk.io", role: "member", status: "active", store: "Dubai Mall", joined: "2025-05-19" },
  { id: "u15", name: "Grace Kim", email: "grace.kim@glowdesk.io", role: "manager", status: "active", store: "Toronto Yorkville", joined: "2024-08-30" },
  { id: "u16", name: "Isabella Rossi", email: "isabella.rossi@glowdesk.io", role: "member", status: "suspended", store: "Paris Flagship", joined: "2025-06-02" },
  { id: "u17", name: "Fatima Zahra", email: "fatima.zahra@glowdesk.io", role: "member", status: "active", store: "Online store", joined: "2025-07-15" },
  { id: "u18", name: "Mia Johansson", email: "mia.j@glowdesk.io", role: "member", status: "invited", store: "Toronto Yorkville", joined: "2026-12-01" },
  { id: "u19", name: "Ayesha Siddiqui", email: "ayesha.s@glowdesk.io", role: "member", status: "active", store: "Dubai Mall", joined: "2025-08-21" },
  { id: "u20", name: "Camille Laurent", email: "camille.laurent@glowdesk.io", role: "manager", status: "active", store: "Online store", joined: "2025-09-04" },
  { id: "u21", name: "Ruby Thompson", email: "ruby.t@glowdesk.io", role: "member", status: "active", store: "London Soho", joined: "2025-10-12" },
  { id: "u22", name: "Hana Sato", email: "hana.sato@glowdesk.io", role: "member", status: "active", store: "Paris Flagship", joined: "2025-11-30" },
];
