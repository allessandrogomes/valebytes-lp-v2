import { PropsWithChildren } from 'react';

export function SectionLayout({ children }: PropsWithChildren) {
  return <section className="mx-40 flex flex-col gap-10">{children}</section>;
}
