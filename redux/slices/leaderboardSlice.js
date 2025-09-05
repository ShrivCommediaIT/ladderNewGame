// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// // 🔐 Move this to .env in production
// const APPKEY = "Py9YJXgBecbbqxjRVaHarcSnJyuzhxGqJTkY6xKZRfrdXFy72HPXvFRvfEjy";

// // 🚦 Change Player Status
// export const changePlayerStatus = createAsyncThunk(
//   "players/changePlayerStatus",
//   async ({ user_id, player_status }, { dispatch, rejectWithValue }) => {
//     try {
//       const res = await fetch(
//         `https://ne-games.com/leaderBoard/api/user/changePlayerStatus?user_id=${user_id}&player_status=${player_status}`,
//         {
//           method: "GET",
//           headers: { APPKEY },
//         }
//       );

//       if (!res.ok) {
//         const errorData = await res.json();
//         throw new Error(errorData.message || "Failed to update status");
//       }

//       // Optionally refetch leaderboard after status change
//       return { user_id, player_status };
//     } catch (error) {
//       return rejectWithValue(error.message || "Unknown error");
//     }
//   }
// );

// export const uploadLadderLogo = createAsyncThunk(
//   "player/uploadLadderLogo",
//   async ({ file, ladder_id }, { rejectWithValue }) => {
//     try {
//       const formData = new FormData();
//       formData.append("logo", file);
//       formData.append("ladder_id", ladder_id);

//       const response = await fetch(
//         "https://ne-games.com/leaderBoard/api/user/updateladderlogo", // ✅ Correct endpoint
//         {
//           method: "POST",
//           headers: {
//             APPKEY:
//               "Py9YJXgBecbbqxjRVaHarcSnJyuzhxGqJTkY6xKZRfrdXFy72HPXvFRvfEjy",
//           },
//           body: formData,
//         }
//       );

//       const result = await response.json();

//       if (!response.ok) {
//         throw new Error(result.message || "Failed to upload logo");
//       }

//       return result;
//     } catch (error) {
//       return rejectWithValue(error.message);
//     }
//   }
// );

// export const fetchLeaderboard = createAsyncThunk(
//   "players/fetchLeaderboard",
//   async ({ ladder_id }, { rejectWithValue }) => {
//     try {
//       const res = await fetch(
//         `https://ne-games.com/leaderBoard/api/user/leaderboard?ladder_id=${ladder_id}`,
//         { headers: { APPKEY } }
//       );

//       if (!res.ok) {
//         const errorData = await res.json();
//         throw new Error(errorData.message || "Failed to fetch leaderboard");
//       }
//       return await res.json();
//     } catch (error) {
//       return rejectWithValue(error.message || "Unknown error");
//     }
//   }
// );

// // 📤 Upload CSV with Ladder ID
// export const uploadCSV = createAsyncThunk(
//   "players/uploadCSV",
//   async ({ file, ladder_id }, { dispatch, rejectWithValue }) => {
//     try {
//       const formData = new FormData();
//       formData.append("ladder_id", ladder_id);
//       formData.append("file", file);

//       const res = await fetch(
//         "https://ne-games.com/leaderBoard/api/user/import",
//         {
//           method: "POST",
//           headers: { APPKEY },
//           body: formData,
//         }
//       );

//       if (!res.ok) {
//         const errorData = await res.json();
//         throw new Error(errorData.message || "CSV upload failed");
//       }

//       // ✅ Refresh leaderboard after upload
//       await dispatch(fetchLeaderboard({ ladder_id }));

//       return true;
//     } catch (error) {
//       return rejectWithValue(error.message || "Unknown error");
//     }
//   }
// );

// // 🧠 Initial State
// const initialState = {
//   players: {
//     data: [],
//     image_path: "",
//   },
//   loading: false,
//   error: null,
//   selectedPlayer: null,
//   status: "idle", // idle | loading | succeeded | failed
// };

// // 🎯 Slice
// const playersSlice = createSlice({
//   name: "players",
//   initialState,
//   reducers: {
//     setSelectedPlayer: (state, action) => {
//       state.selectedPlayer = action.payload;
//     },
//     clearPlayersState: (state) => {
//       state.players = { data: [], image_path: "" };
//       state.selectedPlayer = null;
//       state.error = null;
//       state.status = "idle";
//     },
//     updatePlayerImage: (state, action) => {
//       const { user_id, image } = action.payload;
//       const playerIndex = state.players?.data?.findIndex(
//         (p) => p.id === user_id
//       );
//       if (playerIndex !== -1) {
//         state.players.data[playerIndex].image = image;
//       }
//       // Also update selectedPlayer if needed
//       if (state.selectedPlayer?.id === user_id) {
//         state.selectedPlayer.image = image;
//       }
//     },

//     updatePlayerRank: (state, action) => {
//       const { ladder_id, players } = action.payload;
//       state.players[ladder_id] = {
//         ...state.players[ladder_id],
//         data: players,
//       };
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       // 🟡 Fetch Leaderboard
//       .addCase(fetchLeaderboard.pending, (state) => {
//         state.loading = true;
//         state.status = "loading";
//         state.error = null;
//       })
//       .addCase(fetchLeaderboard.fulfilled, (state, action) => {
//         const ladder_id = action.meta.arg.ladder_id;
//         state.loading = false;
//         state.status = "succeeded";
//         state.players[ladder_id] = {
//           data: action.payload.data,
//           image_path: action.payload.image_path,
//           ladderDetails: action.payload.ladderDetails, // 🆕 this line
//         };
//       })

//       // .addCase(fetchLeaderboard.fulfilled, (state, action) => {
//       //   state.loading = false;
//       //   state.status = "succeeded";
//       //   state.players = {
//       //     data: action.payload.data,
//       //     image_path: action.payload.image_path,
//       //   };
//       // })
//       .addCase(fetchLeaderboard.rejected, (state, action) => {
//         state.loading = false;
//         state.status = "failed";
//         state.error = action.payload;
//         state.players = { data: [], image_path: "" };
//       })
//       .addCase(uploadLadderLogo.fulfilled, (state, action) => {
//         const { ladder_id, logo } = action.payload;
//         if (state.players?.[ladder_id]?.ladderDetails) {
//           state.players[ladder_id].ladderDetails.logo = logo;
//         }
//       })

//       // 📤 Upload CSV
//       .addCase(uploadCSV.pending, (state) => {
//         state.loading = true;
//         state.status = "loading";
//         state.error = null;
//       })
//       .addCase(uploadCSV.fulfilled, (state) => {
//         state.loading = false;
//         state.status = "succeeded";
//       })
//       .addCase(uploadCSV.rejected, (state, action) => {
//         state.loading = false;
//         state.status = "failed";
//         state.error = action.payload;
//       })
//       // 🔄 Change Player Status
//       .addCase(changePlayerStatus.fulfilled, (state, action) => {
//         const { user_id, player_status } = action.payload;
//         const player = state.players.data.find((p) => p.id === user_id);
//         if (player) {
//           player.player_status = player_status;
//         }
//       });
//   },
// });

// // ✅ Export actions and reducer
// export const { setSelectedPlayer, clearPlayersState, updatePlayerImage, updatePlayerRank } =
//   playersSlice.actions;

// export default playersSlice.reducer;





















// ======================================= ==>

   

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// 🔐 Move this to .env in production
const APPKEY = "Py9YJXgBecbbqxjRVaHarcSnJyuzhxGqJTkY6xKZRfrdXFy72HPXvFRvfEjy";

// 🚦 Change Player Status
export const changePlayerStatus = createAsyncThunk(
  "players/changePlayerStatus",
  async ({ user_id, player_status }, { dispatch, rejectWithValue }) => {
    try {
      const res = await fetch(
        `https://ne-games.com/leaderBoard/api/user/changePlayerStatus?user_id=${user_id}&player_status=${player_status}`,
        {
          method: "GET",
          headers: { APPKEY },
        }
      );

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to update status");
      }

      return { user_id, player_status };
    } catch (error) {
      return rejectWithValue(error.message || "Unknown error");
    }
  }
);

export const uploadLadderLogo = createAsyncThunk(
  "player/uploadLadderLogo",
  async ({ file, ladder_id }, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append("logo", file);
      formData.append("ladder_id", ladder_id);

      const response = await fetch(
        "https://ne-games.com/leaderBoard/api/user/updateladderlogo",
        {
          method: "POST",
          headers: { APPKEY },
          body: formData,
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to upload logo");
      }

      return result;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchLeaderboard = createAsyncThunk(
  "players/fetchLeaderboard",
  async ({ ladder_id }, { rejectWithValue }) => {
    try {
      const res = await fetch(
        `https://ne-games.com/leaderBoard/api/user/leaderboard?ladder_id=${ladder_id}`,
        { headers: { APPKEY } }
      );

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to fetch leaderboard");
      }
      return await res.json();
    } catch (error) {
      return rejectWithValue(error.message || "Unknown error");
    }
  }
);

// 📤 Upload CSV with Ladder ID
export const uploadCSV = createAsyncThunk(
  "players/uploadCSV",
  async ({ file, ladder_id }, { dispatch, rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append("ladder_id", ladder_id);
      formData.append("file", file);

      const res = await fetch(
        "https://ne-games.com/leaderBoard/api/user/import",
        {
          method: "POST",
          headers: { APPKEY },
          body: formData,
        }
      );

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "CSV upload failed");
      }

      // Refresh leaderboard after upload
      await dispatch(fetchLeaderboard({ ladder_id }));

      return true;
    } catch (error) {
      return rejectWithValue(error.message || "Unknown error");
    }
  }
);

// 🧠 Initial State
const initialState = {
  players: {}, // ladder_id -> { data: [], image_path: "", ladderDetails: {} }
  loading: false,
  error: null,
  selectedPlayer: null,
  status: "idle", // idle | loading | succeeded | failed
};

// 🎯 Slice
const playersSlice = createSlice({
  name: "players",
  initialState,
  reducers: {
    setSelectedPlayer: (state, action) => {
      state.selectedPlayer = action.payload;
    },
    clearPlayersState: (state) => {
      state.players = {};
      state.selectedPlayer = null;
      state.error = null;
      state.status = "idle";
    },
    updatePlayerImage: (state, action) => {
      const { user_id, image } = action.payload;
      Object.values(state.players).forEach((ladder) => {
        const idx = ladder.data.findIndex((p) => p.id === user_id);
        if (idx !== -1) ladder.data[idx].image = image;
      });
      if (state.selectedPlayer?.id === user_id) {
        state.selectedPlayer.image = image;
      }
    },
    updatePlayerRank: (state, action) => {
      const { ladder_id, players } = action.payload;
      state.players[ladder_id] = {
        ...state.players[ladder_id],
        data: players,
      };
    },
    // ✅ NEW: setPlayers
    setPlayers: (state, action) => {
      const { ladder_id, players } = action.payload;
      if (!state.players[ladder_id]) state.players[ladder_id] = { data: [], image_path: "", ladderDetails: {} };
      state.players[ladder_id].data = players;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch leaderboard
      .addCase(fetchLeaderboard.pending, (state) => {
        state.loading = true;
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchLeaderboard.fulfilled, (state, action) => {
        const ladder_id = action.meta.arg.ladder_id;
        state.loading = false;
        state.status = "succeeded";
        state.players[ladder_id] = {
          data: action.payload.data || [],
          image_path: action.payload.image_path,
          ladderDetails: action.payload.ladderDetails,
        };
      })
      .addCase(fetchLeaderboard.rejected, (state, action) => {
        state.loading = false;
        state.status = "failed";
        state.error = action.payload;
        state.players = {};
      })
      .addCase(uploadLadderLogo.fulfilled, (state, action) => {
        const { ladder_id, logo } = action.payload;
        if (state.players?.[ladder_id]?.ladderDetails) {
          state.players[ladder_id].ladderDetails.logo = logo;
        }
      })
      .addCase(uploadCSV.pending, (state) => {
        state.loading = true;
        state.status = "loading";
        state.error = null;
      })
      .addCase(uploadCSV.fulfilled, (state) => {
        state.loading = false;
        state.status = "succeeded";
      })
      .addCase(uploadCSV.rejected, (state, action) => {
        state.loading = false;
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(changePlayerStatus.fulfilled, (state, action) => {
        const { user_id, player_status } = action.payload;
        Object.values(state.players).forEach((ladder) => {
          const idx = ladder.data.findIndex((p) => p.id === user_id);
          if (idx !== -1) ladder.data[idx].player_status = player_status;
        });
      });
  },
});

// ✅ Export actions and reducer
export const {
  setSelectedPlayer,
  clearPlayersState,
  updatePlayerImage,
  updatePlayerRank,
  setPlayers, // ✅ newly added
} = playersSlice.actions;

export default playersSlice.reducer;
