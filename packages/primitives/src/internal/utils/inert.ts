import { version } from 'react';

// React 18 treats inert as an unknown attribute and drops boolean values.
// Keep its HTML present on the server as well as after hydration.
export const inertAttribute = version.startsWith('18.') ? ('' as unknown as true) : true;
