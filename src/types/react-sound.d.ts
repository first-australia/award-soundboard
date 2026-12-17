// Types for react-sound 1.2, written from its source. @types/react-sound
// lacks the `Sound.status` constants and types the event callbacks without
// their arguments, while react-sound passes them the SoundManager 2 sound.

declare module "react-sound" {
  import { Component } from "react";

  type PlayStatus = "PLAYING" | "STOPPED" | "PAUSED";

  export interface ReactSoundProps {
    url: string;
    playStatus: PlayStatus;
    position?: number;
    playFromPosition?: number;
    volume?: number;
    playbackRate?: number;
    autoLoad?: boolean;
    loop?: boolean;
    onError?: (
      errorCode: number,
      description: string,
      sound: soundmanager.SMSound,
    ) => void;
    onLoading?: (sound: soundmanager.SMSound) => void;
    onLoad?: (sound: soundmanager.SMSound) => void;
    onPlaying?: (sound: soundmanager.SMSound) => void;
    onPause?: (sound: soundmanager.SMSound) => void;
    onResume?: (sound: soundmanager.SMSound) => void;
    onStop?: (sound: soundmanager.SMSound) => void;
    onFinishedPlaying?: () => void;
    onBufferChange?: (isBuffering: boolean) => void;
  }

  export default class Sound extends Component<ReactSoundProps> {
    static status: {
      readonly PLAYING: "PLAYING";
      readonly STOPPED: "STOPPED";
      readonly PAUSED: "PAUSED";
    };
  }
}
