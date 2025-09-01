declare global {
  const __dev__: boolean;
  const __mode__: string;
  const __debug__: boolean;
}

interface Window {
  jwplayer?: jwplayer.JWPlayerStatic;
}

interface HTMLDivElement {
  inert: boolean;
}

type OTTConfig = {
  name: string;
  shortname: string;
  description: string;
};


export { };
