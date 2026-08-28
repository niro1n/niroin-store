export interface CustomerReview {
  id: string;
  name: string;
  rating: number;
  comment: string;
  productName?: string;
  date?: string;
  isVerified?: boolean;
}
