import {
  Receipt, Layers, Boxes, Users, Stethoscope, Landmark, Handshake, GraduationCap, Store, Code2,
  Zap, ShieldCheck, BarChart3, Cloud, Smartphone, FileText, Bell, CalendarCheck, CreditCard,
  Package, Truck, Workflow, Database, Lock, MapPin, ClipboardList, Wallet, UserCheck, Clock,
  Banknote, Building2, Network, MessageCircle, QrCode, Printer, TrendingUp, Settings, Pill,
  BedDouble, FlaskConical, HeartPulse, BookOpen, Calendar, Gift, Target, ShoppingCart, Shirt,
  UtensilsCrossed, Percent, Tag, RefreshCw, Siren, Fingerprint, UserPlus, Search, Globe,
  Gauge, Headphones, Rocket, Armchair, Briefcase, Star,
  type LucideProps,
} from "lucide-react";

// Pudhu icon venumna inga add pannunga, adhu thaanaga IconName-la varum.
export const ICONS = {
  Receipt, Layers, Boxes, Users, Stethoscope, Landmark, Handshake, GraduationCap, Store, Code2,
  Zap, ShieldCheck, BarChart3, Cloud, Smartphone, FileText, Bell, CalendarCheck, CreditCard,
  Package, Truck, Workflow, Database, Lock, MapPin, ClipboardList, Wallet, UserCheck, Clock,
  Banknote, Building2, Network, MessageCircle, QrCode, Printer, TrendingUp, Settings, Pill,
  BedDouble, FlaskConical, HeartPulse, BookOpen, Calendar, Gift, Target, ShoppingCart, Shirt,
  UtensilsCrossed, Percent, Tag, RefreshCw, Siren, Fingerprint, UserPlus, Search, Globe,
  Gauge, Headphones, Rocket, Armchair, Briefcase, Star,
} as const;

export type IconName = keyof typeof ICONS;

export default function ProductIcon({ name, ...props }: { name: IconName } & LucideProps) {
  const Icon = ICONS[name];
  return <Icon {...props} />;
}
