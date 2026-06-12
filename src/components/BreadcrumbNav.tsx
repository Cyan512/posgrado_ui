import { Fragment } from 'react';
import Link from 'next/link';
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from '@/src/components/ui/breadcrumb';

interface Crumb {
  label: string;
  href?: string;
}

export function BreadcrumbNav({ items, light }: { items: Crumb[]; light?: boolean }) {
  return (
    <Breadcrumb className={light ? '[&_a]:text-white/70 [&_span]:text-white/70 [&_a:hover]:text-white [&_svg]:text-white/30' : ''}>
      <BreadcrumbList>
        {items.map((item, i) => (
          <Fragment key={i}>
            {i > 0 && <BreadcrumbSeparator />}
            <BreadcrumbItem>
              {item.href ? (
                <BreadcrumbLink asChild>
                  <Link href={item.href}>{item.label}</Link>
                </BreadcrumbLink>
              ) : (
                <BreadcrumbPage>{item.label}</BreadcrumbPage>
              )}
            </BreadcrumbItem>
          </Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
