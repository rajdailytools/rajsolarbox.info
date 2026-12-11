import {
  BatteryCharging,
  BookOpen,
  Calculator,
  Compass,
  Cpu,
  Gauge,
  Grid2x2,
  Ruler,
  ShieldCheck,
  Sun,
  TrendingUp,
  Wallet,
  Wrench,
  Zap,
} from 'lucide-react';
import type { CategoryIconKey } from '../types/content';

interface CategoryIconProps {
  name: CategoryIconKey;
  className?: string;
}

export function CategoryIcon({ name, className = 'w-5 h-5' }: CategoryIconProps) {
  switch (name) {
    case 'sun':
      return <Sun className={className} aria-hidden="true" />;
    case 'grid':
      return <Grid2x2 className={className} aria-hidden="true" />;
    case 'calculator':
      return <Calculator className={className} aria-hidden="true" />;
    case 'ruler':
      return <Ruler className={className} aria-hidden="true" />;
    case 'zap':
      return <Zap className={className} aria-hidden="true" />;
    case 'wallet':
      return <Wallet className={className} aria-hidden="true" />;
    case 'trending-up':
      return <TrendingUp className={className} aria-hidden="true" />;
    case 'battery':
      return <BatteryCharging className={className} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={className} aria-hidden="true" />;
    case 'gauge':
      return <Gauge className={className} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={className} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'book-open':
    default:
      return <BookOpen className={className} aria-hidden="true" />;
  }
}
