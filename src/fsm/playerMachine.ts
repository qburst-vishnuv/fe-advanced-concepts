import { assign, createMachine, setup } from "xstate";

export interface PlayerContext {
  playbackRate: number;
  volume: number;
  currentTime: number;
  duration: number;
}

export type PlayerEvents = 
    | { type: 'LOAD'; src: string}
    | { type: 'LOADED'; duration: number }
    | { type: 'ERROR'; message: string }
    | { type: 'PLAY'}
    | { type: 'PAUSE'}
    | { type: 'TOGGLE_MUTE'}
    | { type: 'SET_VOLUME'; value: number }
    | { type: 'SET_RATE'; rate: number }
    | { type: 'TIME_UPDATE'; time: number }
    | { type: 'USER_ACTIVITY';}


export const playerMachine = 

setup({ 
   types: {
        context: {} as PlayerContext,
        events: {} as PlayerEvents
   },
   actions: {
        setDuration: assign({
            duration: ({event}) => (event.type === "LOADED" ? event.duration  : 0)
        }),
        setRate: assign({
            playbackRate: ({ event }) => (event.type === 'SET_RATE' ? event.rate : 1)
        }),
        setVolume: assign({
            volume: ({ event }) => (event.type === "SET_VOLUME" ? event.value: 1)
        }),
        setTime: assign({
            currentTime: ({ event}) => (event.type === "TIME_UPDATE" ? event.time: 0)
        })
   }

})
.createMachine({
    id: 'media-player',
    initial: 'idle',
    context: {
        playbackRate: 1.0,
        volume: 1.0,
        currentTime: 0,
        duration: 0,
    },
    states: {
        
    }
});

