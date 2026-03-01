import cn from 'classnames';
import { type LucideProps } from 'lucide-react';
import React, { lazy } from 'react';

// #region Types
type IconType =
  | 'ChevronLeft'
  | 'ChevronRight'
  | 'ChevronUp'
  | 'ChevronDown'
  | 'Menu'
  | 'Heart'
  | 'ShoppingBag'
  | 'Home'
  | 'X'
  | 'Minus'
  | 'Plus'
  | 'BookHeart'
  | 'MailCheck';

interface Props {
  iconSlug: IconType;
  toIncludeBaseIconClass?: boolean;
  className?: string;
}

type LucideIcon = React.LazyExoticComponent<
  React.ForwardRefExoticComponent<
    Omit<LucideProps, 'ref'> & React.RefAttributes<SVGSVGElement>
  >
>;
// #endregion

// #region Lazy imports
const icons: {
  [key: string]: LucideIcon;
} = {
  ChevronLeft: lazy(() =>
    import('lucide-react').then((module) => ({
      default: module.ChevronLeftIcon,
    })),
  ),
  ChevronRight: lazy(() =>
    import('lucide-react').then((module) => ({
      default: module.ChevronRightIcon,
    })),
  ),
  ChevronUp: lazy(() =>
    import('lucide-react').then((module) => ({
      default: module.ChevronUpIcon,
    })),
  ),
  ChevronDown: lazy(() =>
    import('lucide-react').then((module) => ({ default: module.ChevronDown })),
  ),
  Menu: lazy(() =>
    import('lucide-react').then((module) => ({ default: module.Menu })),
  ),
  Home: lazy(() =>
    import('lucide-react').then((module) => ({ default: module.Home })),
  ),
  ShoppingBag: lazy(() =>
    import('lucide-react').then((module) => ({
      default: module.ShoppingBagIcon,
    })),
  ),
  X: lazy(() =>
    import('lucide-react').then((module) => ({ default: module.X })),
  ),
  MailCheck: lazy(() =>
    import('lucide-react').then((module) => ({ default: module.MailCheck })),
  ),
};
// #endregion

export const Icon: React.FC<Props> = ({
  iconSlug,
  toIncludeBaseIconClass = true,
  className = '',
}) => {
  const I = icons[iconSlug];

  if (!I) {
    return false;
  }

  return <I className={cn(className, { icon: toIncludeBaseIconClass })}></I>;
};
