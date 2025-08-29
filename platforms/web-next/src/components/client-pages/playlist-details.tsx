"use client";
import PlaylistScreenRouter from '@jwp/ott-ui-react-next/src/pages/ScreenRouting/PlaylistScreenRouter';
import type { AppMenuType } from 'packages/common-next/types/config';

import { ClientProvider } from '../client-provider/ClientProvider';

export default function PlaylistDetails({ playlistId, type }: { playlistId: string, type: AppMenuType }) {
    return (
        <ClientProvider>
            <PlaylistScreenRouter type={type} playlistId={playlistId} />
        </ClientProvider>
    )
}