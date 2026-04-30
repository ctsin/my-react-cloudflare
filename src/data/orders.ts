export type Order = {
  id: string;
  customer: string;
  status: "Processing" | "Ready to ship" | "Delivered";
  total: string;
  channel: string;
  updatedAt: string;
};

export const orders: Order[] = [
  {
    id: "SO-1048",
    customer: "Atelier Soma",
    status: "Processing",
    total: "$1,280",
    channel: "Retail",
    updatedAt: "5 minutes ago",
  },
  {
    id: "SO-1047",
    customer: "Northwind Studio",
    status: "Ready to ship",
    total: "$860",
    channel: "Wholesale",
    updatedAt: "22 minutes ago",
  },
  {
    id: "SO-1046",
    customer: "Mercury Goods",
    status: "Delivered",
    total: "$2,430",
    channel: "Retail",
    updatedAt: "2 hours ago",
  },
];