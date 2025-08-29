import { usePathname, useRouter, useSearchParams } from 'next/navigation';

const useNextNavigate = () => {
  const router = useRouter();
  return (path: string, options: { replace?: boolean } = {}) => {
    if (options.replace) {
      router.replace(path);
    } else {
      router.push(path);
    }
  };
};

const useSetSearchParams = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  return (params: Record<string, string>) => {
    router.push(`${pathname}?${new URLSearchParams({ ...Object.fromEntries(searchParams), ...params }).toString()}`);
  };
};

export { useNextNavigate, useSetSearchParams };
