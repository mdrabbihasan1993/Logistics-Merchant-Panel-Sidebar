
export type TabName = 
  | 'Dashboard' 
  | 'Quick Booking' 
  | 'Pickup Request' 
  | 'Fraud Check' 
  | 'No Entry Parcel' 
  | 'Cancel Approval' 
  | 'Payments' 
  | 'Reward Dashboard' 
  | 'Cupon' 
  | 'Reward store' 
  | 'Support' 
  | 'KAM details' 
  | 'Pricing Plan' 
  | 'Developer API' 
  | 'Settings' 
  | 'What is new?';

export interface MenuItemData {
  name: TabName;
  icon: any;
  badge?: string;
}

export interface MenuGroup {
  title: string;
  items: MenuItemData[];
}

export interface Parcel {
  id: string;
  recipientName: string;
  phone: string;
  address: string;
  area: string;
  amount: number;
  status: 'Pending' | 'Delivered' | 'Returned' | 'In Transit';
  date: string;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  status: 'Completed' | 'Processing';
}
