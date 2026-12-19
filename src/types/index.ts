export interface WeddingEvent {
  id: number;
  day: string;
  month: string;
  time: string;
  title: string;
  description: string;
  detailsLink: string;
}

export interface Wish {
  id: number;
  name: string;
  relation: string;
  message: string;
}