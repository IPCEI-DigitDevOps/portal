import { ComponentProps, ElementType, Suspense } from 'react';

import Loader from './Loader';

/** Wraps a lazily loaded component in Suspense, showing the top progress bar while it loads. */

export default function Loadable<C extends ElementType<any>>(Component: C) {
  return function LoadableComponent(props: ComponentProps<C>) {
    return (
      <Suspense fallback={<Loader />}>
        <Component {...props} />
      </Suspense>
    );
  };
}
