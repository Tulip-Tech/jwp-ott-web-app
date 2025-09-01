
import SearchDetails from "../../../components/client-pages/search-details";

export const generateStaticParams = async () => []


export async function generateMetadata({ params }: { params: Promise<{ query: string }> }) {
  // try {

  const searchQuery = decodeURIComponent((await params)?.query);

  // const playlist = await apiService.getPlaylistById(playlistId, {
  // });

  // if (!playlist) 
  // return { title: "Playlist Not Found" };
  return { title: "Search Results: " + searchQuery || "" };

  // return {
  //   title: playlist.title,
  //   description: playlist.description,

  //   openGraph: {
  //     title: playlist.title,
  //     description: playlist.description,
  //     url: `/p/${playlistId}`,
  //   },
  // };
  // } catch (error) {
  //   return { title: "Playlist Not Found "};
  // }
}


export default async function PlaylistPage({ params }: { params: Promise<{ query: string }> }) {
  const query = decodeURIComponent((await params)?.query);

  return <SearchDetails query={query} />
}