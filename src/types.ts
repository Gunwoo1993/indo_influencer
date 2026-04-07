export interface Influencer {
  id: string;
  name: string;
  avatar: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  commission: number;
  image: string;
  duration: string;
  participatingInfluencers: Influencer[];
  description: string;
  category: string;
}

export interface Application {
  id: string;
  productId: string;
  status: 'pending' | 'ongoing' | 'completed';
  appliedAt: string;
}

export interface SettlementInfo {
  totalAmount: number;
  paidAmount: number;
  pendingAmount: number;
  account: string;
}
