// Shared types for frontend

export type Holding = {
  _id: string;
  symbol: string;
  quantity: number;
  avgBuyPrice: number;
  currentPrice?: number;
  [key: string]: any;
};

export type Portfolio = {
  _id: string;
  name: string;
  holdings: Holding[];
  [key: string]: any;
};
