import { useId } from 'react';

/** React ids can contain characters that break `url(#id)` references, so strip them. */
export const useSvgId = () => useId().replace(/[^\w-]/g, '');
