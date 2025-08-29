import ApiService from "@jwp/ott-common-next/src/services/ApiService";
import { APP_CONFIG_ITEM_TYPE } from "packages/common-next/src/constants";

import PlaylistDetails from "../../../components/client-pages/playlist-details";

const apiService = new ApiService();

export const generateStaticParams = async () => []


export async function generateMetadata({ params }: { params: Promise<{ paths: string[] }> }) {
  try {

    const playlistId = (await params).paths[0];

    const playlist = await apiService.getPlaylistById(playlistId, {
    });

    if (!playlist) return { title: "Playlist Not Found" };

    return {
      title: playlist.title,
      description: playlist.description,

      openGraph: {
        title: playlist.title,
        description: playlist.description,
        url: `/p/${playlistId}`,
      },
    };
  } catch (error) {
    return { title: "Playlist Not Found" };
  }
}


export default async function PlaylistPage({ params }: { params: Promise<{ paths: string[] }> }) {
  const { paths } = await params;

  return <PlaylistDetails playlistId={paths[0]} type={APP_CONFIG_ITEM_TYPE.content_list} />
}