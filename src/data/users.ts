export type UserStatus = "active" | "invited" | "suspended";

export type ManagedUser = {
  id: string;
  name: string;
  email: string;
  status: UserStatus;
  store: string;
  /** ISO date (YYYY-MM-DD). */
  joined: string;
};

export const userStatuses: { value: UserStatus; label: string }[] = [
  { value: "active", label: "Active" },
  { value: "invited", label: "Invited" },
  { value: "suspended", label: "Suspended" },
];

export const stores = ["Paris Flagship", "London Soho", "Dubai Mall", "Toronto Yorkville", "Online store"] as const;

/** Seed data for the mock users API. */
export const seedUsers: ManagedUser[] = [
  { id: "u01", name: "Sofia Martinez", email: "sofia@rougeatelier.com", status: "active", store: "Online store", joined: "2024-03-12" },
  { id: "u02", name: "Hannah Lee", email: "hannah.lee@glowdesk.io", status: "active", store: "Paris Flagship", joined: "2024-05-02" },
  { id: "u03", name: "Amara Okafor", email: "amara@bloombeauty.co", status: "active", store: "London Soho", joined: "2024-06-18" },
  { id: "u04", name: "Zara Ahmed", email: "zara.ahmed@aurastudio.com", status: "active", store: "Dubai Mall", joined: "2024-07-09" },
  { id: "u05", name: "Chloé Dubois", email: "chloe@lumiere.fr", status: "active", store: "Paris Flagship", joined: "2024-02-21" },
  { id: "u06", name: "Priya Nair", email: "priya.nair@velvetco.com", status: "invited", store: "Online store", joined: "2026-11-24" },
  { id: "u07", name: "Maya Chen", email: "maya.chen@glowdesk.io", status: "active", store: "Toronto Yorkville", joined: "2025-01-14" },
  { id: "u08", name: "Léa Fontaine", email: "lea.fontaine@glowdesk.io", status: "active", store: "Paris Flagship", joined: "2025-02-03" },
  { id: "u09", name: "Emily Carter", email: "emily.carter@glowdesk.io", status: "suspended", store: "London Soho", joined: "2024-09-27" },
  { id: "u10", name: "Aisha Rahman", email: "aisha.rahman@glowdesk.io", status: "active", store: "Dubai Mall", joined: "2024-10-11" },
  { id: "u11", name: "Noor Malik", email: "noor.malik@glowdesk.io", status: "active", store: "Online store", joined: "2025-03-22" },
  { id: "u12", name: "Sara Lindqvist", email: "sara.l@glowdesk.io", status: "invited", store: "London Soho", joined: "2026-11-29" },
  { id: "u13", name: "Olivia Brooks", email: "olivia.brooks@glowdesk.io", status: "active", store: "Toronto Yorkville", joined: "2025-04-08" },
  { id: "u14", name: "Yasmin Haddad", email: "yasmin.h@glowdesk.io", status: "active", store: "Dubai Mall", joined: "2025-05-19" },
  { id: "u15", name: "Grace Kim", email: "grace.kim@glowdesk.io", status: "active", store: "Toronto Yorkville", joined: "2024-08-30" },
  { id: "u16", name: "Isabella Rossi", email: "isabella.rossi@glowdesk.io", status: "suspended", store: "Paris Flagship", joined: "2025-06-02" },
  { id: "u17", name: "Fatima Zahra", email: "fatima.zahra@glowdesk.io", status: "active", store: "Online store", joined: "2025-07-15" },
  { id: "u18", name: "Mia Johansson", email: "mia.j@glowdesk.io", status: "invited", store: "Toronto Yorkville", joined: "2026-12-01" },
  { id: "u19", name: "Ayesha Siddiqui", email: "ayesha.s@glowdesk.io", status: "active", store: "Dubai Mall", joined: "2025-08-21" },
  { id: "u20", name: "Camille Laurent", email: "camille.laurent@glowdesk.io", status: "active", store: "Online store", joined: "2025-09-04" },
  { id: "u21", name: "Ruby Thompson", email: "ruby.t@glowdesk.io", status: "active", store: "London Soho", joined: "2025-10-12" },
  { id: "u22", name: "Hana Sato", email: "hana.sato@glowdesk.io", status: "active", store: "Paris Flagship", joined: "2025-11-30" },
];
