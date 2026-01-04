
import { 
  LayoutDashboard, 
  Zap, 
  Truck, 
  AlertCircle, 
  CheckCircle2, 
  Trophy, 
  Ticket, 
  Store, 
  LifeBuoy, 
  Settings, 
  CreditCard, 
  Code2, 
  Sparkles,
  Wallet,
  ShieldCheck,
  Contact
} from 'lucide-react';
import { MenuGroup } from './types';

export const MENU_GROUPS: MenuGroup[] = [
  {
    title: "Overview",
    items: [
      { name: 'Dashboard', icon: LayoutDashboard },
    ]
  },
  {
    title: "Logistics",
    items: [
      { name: 'Quick Booking', icon: Zap },
      { name: 'Pickup Request', icon: Truck },
      { name: 'Fraud Check', icon: ShieldCheck, badge: 'AI' },
      { name: 'No Entry Parcel', icon: AlertCircle },
      { name: 'Cancel Approval', icon: CheckCircle2 },
    ]
  },
  {
    title: "Finance",
    items: [
      { name: 'Payments', icon: Wallet },
    ]
  },
  {
    title: "Growth & Rewards",
    items: [
      { name: 'Reward Dashboard', icon: Trophy },
      { name: 'Cupon', icon: Ticket },
      { name: 'Reward store', icon: Store },
    ]
  },
  {
    title: "Help & Assistance",
    items: [
      { name: 'Support', icon: LifeBuoy },
      { name: 'KAM details', icon: Contact },
    ]
  },
  {
    title: "Tools",
    items: [
      { name: 'Pricing Plan', icon: CreditCard },
      { name: 'Developer API', icon: Code2 },
      { name: 'Settings', icon: Settings },
    ]
  }
];

export const COLORS = {
  primary: '#1a3762',
  secondary: '#ff751f',
  background: '#fcfcfc',
  border: '#e2e8f0',
};
