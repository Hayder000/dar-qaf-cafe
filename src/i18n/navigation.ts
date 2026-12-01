import * as React from 'react';
import { createNavigation } from 'next-intl/navigation';
import { routing } from './routing';

const {
  Link: IntlLink,
  redirect,
  usePathname,
  useRouter,
  getPathname,
} = createNavigation(routing);

type IntlLinkProps = React.ComponentProps<typeof IntlLink>;

export function Link({
  prefetch = false,
  scroll = false,
  ...props
}: IntlLinkProps) {
  return React.createElement(IntlLink, { prefetch, scroll, ...props });
}

export { redirect, usePathname, useRouter, getPathname };
