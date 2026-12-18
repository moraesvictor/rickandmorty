"use client";

import clsx from 'clsx';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
    { name: 'Characters', href: '/', match: ['/', '/character'] },
    { name: 'Locations', href: '/locations', match: ['/locations'] },
];

const isActive = (pathname: string, match: string[]) =>
    match.some((path) => path === '/' ? pathname === '/' : pathname === path || pathname.startsWith(`${path}/`));

export default function NavLinks() {
    const pathname = usePathname()
    return (
        <ul className='flex items-center gap-2'>
            {links.map((link) => {
                const active = isActive(pathname, link.match);
                return (
                    <li key={link.name}>
                        <Link
                            href={link.href}
                            aria-current={active ? 'page' : undefined}
                            className={clsx("flex min-h-[48px] min-w-[44px] items-center justify-center rounded-md px-3 text-sm font-medium hover:bg-[#b3c931] hover:text-blue-950", {
                                'bg-[#42b4ca] text-blue-600': active,
                            })}
                        >
                            <span className={clsx("text-gray-800 font-semibold", { 'underline underline-offset-4 decoration-2 font-bold': active })}>{link.name}</span>
                        </Link>
                    </li>
                );
            })}
        </ul>
    );
}
