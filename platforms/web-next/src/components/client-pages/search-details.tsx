"use client";
import Search from '@jwp/ott-ui-react-next/src/pages/Search/Search';

import { ClientProvider } from '../client-provider/ClientProvider';

export default function SearchDetails({ query }: { query: string }) {
    return (
        <ClientProvider>
            <Search query={query} />
        </ClientProvider>
    )
}