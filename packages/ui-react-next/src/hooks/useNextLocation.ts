import { usePathname, useSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import type { Location } from 'react-router';

const useNextLocation = () => {
  const pathname = usePathname();
  const search = useSearchParams();
  const location: Location = useMemo(
    () => ({
      pathname: pathname ?? '',
      search: search.toString() ?? '',
      hash: '',
      key: '',
      state: null,
    }),
    [pathname, search],
  );

  return location;
};

export default useNextLocation;
