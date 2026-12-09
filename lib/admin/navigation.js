import {
  BookOpen,
  BookPlus,
  LayoutDashboard,
  Mail,
  Settings,
  UserRound,
} from 'lucide-react';

export const ADMIN_ROOT = { label: 'Admin', href: '/admin' };
const BOOKS_CRUMB = { label: 'Manage Books', href: '/admin/books' };

const isExactPath = (href) => (pathname) => pathname === href;

export const ADMIN_NAV_ITEMS = [
  {
    label: 'Overview',
    href: '/admin',
    icon: LayoutDashboard,
    isActive: isExactPath('/admin'),
  },
  {
    label: 'Manage Books',
    href: '/admin/books',
    icon: BookOpen,
    isActive: (pathname) =>
      pathname === '/admin/books' ||
      (pathname.startsWith('/admin/books/') && pathname !== '/admin/books/new'),
  },
  {
    label: 'Add New Book',
    href: '/admin/books/new',
    icon: BookPlus,
    isActive: isExactPath('/admin/books/new'),
  },
  {
    label: 'Author Profile',
    href: '/admin/profile',
    icon: UserRound,
    isActive: isExactPath('/admin/profile'),
  },
  {
    label: 'Enquiries / Messages',
    href: '/admin/enquiries',
    icon: Mail,
    isActive: isExactPath('/admin/enquiries'),
  },
  {
    label: 'Website Settings',
    href: '/admin/settings',
    icon: Settings,
    isActive: isExactPath('/admin/settings'),
  },
];

const ADMIN_ROUTES = [
  { matches: isExactPath('/admin'), title: 'Overview', crumbs: [] },
  { matches: isExactPath('/admin/books'), title: 'Manage Books', crumbs: [] },
  { matches: isExactPath('/admin/books/new'), title: 'Add New Book', crumbs: [BOOKS_CRUMB] },
  {
    matches: (pathname) => /^\/admin\/books\/[^/]+\/edit$/.test(pathname),
    title: 'Edit Book',
    crumbs: [BOOKS_CRUMB],
  },
  { matches: isExactPath('/admin/profile'), title: 'Author Profile', crumbs: [] },
  { matches: isExactPath('/admin/enquiries'), title: 'Enquiries / Messages', crumbs: [] },
  { matches: isExactPath('/admin/settings'), title: 'Website Settings', crumbs: [] },
];

const FALLBACK_ROUTE = { title: 'Dashboard', crumbs: [] };

export function getAdminRouteInfo(pathname) {
  return ADMIN_ROUTES.find((route) => route.matches(pathname)) ?? FALLBACK_ROUTE;
}
