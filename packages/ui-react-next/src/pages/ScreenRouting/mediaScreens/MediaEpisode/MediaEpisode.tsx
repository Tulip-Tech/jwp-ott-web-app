import type { PlaylistItem } from '@jwp/ott-common-next/types/playlist';
import { buildLegacySeriesUrlFromMediaItem, mediaURL } from '@jwp/ott-common-next/src/utils/urlFormatting';
import { useSeriesLookup } from '@jwp/ott-hooks-react-next/src/series/useSeriesLookup';
import useMedia from '@jwp/ott-hooks-react-next/src/useMedia';
import { useSearchParams } from 'next/navigation';

import type { ScreenComponent } from '../../../../../types/screens';
import Loading from '../../../Loading/Loading';
import { useNextNavigate } from '../../../../hooks/useNextNavigate';

/**
 * This media series episode screen is used to redirect an episode item to the series page.
 */
const MediaEpisode: ScreenComponent<PlaylistItem> = ({ data: media, isLoading: isMediaLoading }) => {
  const mediaId = media.mediaid;
  const searchParams = useSearchParams();
  const navigate = useNextNavigate();

  const play = searchParams?.get('play') === '1';
  const feedId = searchParams?.get('r');

  const { data: episodeInSeries, isLoading: isSeriesIdLoading } = useSeriesLookup(media.mediaid);
  const { isLoading: isSeriesMediaLoading, data: seriesMedia } = useMedia(episodeInSeries?.series_id || '');

  // Prevent rendering multiple times when we are loading data
  if (isMediaLoading || isSeriesIdLoading || isSeriesMediaLoading) {
    return <Loading />;
  }

  if (!episodeInSeries) {
    navigate(buildLegacySeriesUrlFromMediaItem(media, play, feedId));
    return null;
  }

  const { mediaid: id, title } = seriesMedia as PlaylistItem;

  navigate(
    mediaURL({
      episodeId: mediaId,
      id,
      title,
      play,
      playlistId: feedId,
    }),
    {
      replace: true,
    },
  );
  return null;
};

export default MediaEpisode;
