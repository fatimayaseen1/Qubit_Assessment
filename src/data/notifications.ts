export type Notification = {
  id: string;
  title: string;
  description: string;
  time: string;
  type: "order" | "stock" | "user" | "review";
};

export const notifications: Notification[] = [
  {
    id: "n1",
    title: "Low stock: Rose Velvet 04",
    description: "Only 12 units left across all stores.",
    time: "5 min ago",
    type: "stock",
  },
  {
    id: "n2",
    title: "New order #4821",
    description: "$128.00 from Paris · 3 items",
    time: "18 min ago",
    type: "order",
  },
  {
    id: "n3",
    title: "New team member",
    description: "Amara Okafor joined as Store Manager.",
    time: "2 h ago",
    type: "user",
  },
  {
    id: "n4",
    title: "5-star review",
    description: "“Honey Glow 220 is my perfect match!”",
    time: "Yesterday",
    type: "review",
  },
];
