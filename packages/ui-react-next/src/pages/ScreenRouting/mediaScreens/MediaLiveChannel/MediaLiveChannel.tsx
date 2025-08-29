import type { PlaylistItem } from '@jwp/ott-common-next/types/playlist';
import { liveChannelsURL } from '@jwp/ott-common-next/src/utils/urlFormatting';

import type { ScreenComponent } from '../../../../../types/screens';
import Loading from '../../../Loading/Loading';
import MediaMovie from '../MediaMovie/MediaMovie';
import { useNextNavigate } from '../../../../hooks/useNextNavigate';

const MediaLiveChannel: ScreenComponent<PlaylistItem> = ({ data, isLoading }) => {
  const liveChannelsId = data.liveChannelsId;
  const navigate = useNextNavigate();
  if (isLoading) {
    return <Loading />;
  }

  // this live channel is part of a live channels (TV Guide) page
  if (liveChannelsId) {
    navigate(liveChannelsURL(liveChannelsId, data.mediaid), { replace: true });
    return null;
  }

  // this live channel is "just" a media item
  return <MediaMovie data={data} isLoading={isLoading} />;
};

export default MediaLiveChannel;
