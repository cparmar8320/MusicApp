import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  currentTrack: null, // Tracks: { id, name, artist, image, src }
  isPlaying: false,
  queue: [],          // Tracks the current active row category array queue
  currentIndex: 0,
};

const playerSlice = createSlice({
  name: "player",
  initialState,
  reducers: {
    // 1. Loaded when a card is clicked
    setCurrentTrack: (state, action) => {
      state.currentTrack = action.payload.track;
      state.queue = action.payload.queue || [action.payload.track];
      state.currentIndex = action.payload.index || 0;
      state.isPlaying = true;
    },

    // 2. Toggles Play and Pause states
    togglePlayPause: (state) => {
      // Guard condition: Cannot toggle playback state if no song is loaded
      if (state.currentTrack) {
        state.isPlaying = !state.isPlaying;
      }
    },

    // 3. Skip to the next song in the active row queue
    nextTrack: (state) => {
      if (state.queue.length > 0) {
        // If it reaches the final track, loop back to the first track (index 0)
        if (state.currentIndex >= state.queue.length - 1) {
          state.currentIndex = 0;
        } else {
          state.currentIndex += 1;
        }
        state.currentTrack = state.queue[state.currentIndex];
        state.isPlaying = true;
      }
    },

    // 4. Skip back to the previous track
    prevTrack: (state) => {
      if (state.queue.length > 0) {
        // If clicked on the first song, cycle back to the end of the queue
        if (state.currentIndex <= 0) {
          state.currentIndex = state.queue.length - 1;
        } else {
          state.currentIndex -= 1;
        }
        state.currentTrack = state.queue[state.currentIndex];
        state.isPlaying = true;
      }
    }
  }
});

export const { setCurrentTrack, togglePlayPause, nextTrack, prevTrack } = playerSlice.actions;
export default playerSlice.reducer;