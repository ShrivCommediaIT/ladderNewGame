import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const APPKEY = "Py9YJXgBecbbqxjRVaHarcSnJyuzhxGqJTkY6xKZRfrdXFy72HPXvFRvfEjy";

//  Fetch gradebars
export const fetchGradebars = createAsyncThunk(
  "gradebar/fetchGradebars",
  async (ladder_id, { rejectWithValue }) => {
    try {
      const res = await fetch(
        `https://ne-games.com/leaderBoard/api/user/leaderboard?ladder_id=${ladder_id}`,
        { headers: { APPKEY } }
      );
      const data = await res.json();
      if (data.status !== 200) return rejectWithValue(data.message || "Failed to fetch gradebars");
      return {
        gradebarDetails: data.gradebarDetails || [],
        preset: data.preset || 10,
      };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// Update gradebar
export const updategradeBar = createAsyncThunk(
  "gradebar/updategradeBar",
  async ({ gradebar_id, gradebar_details }, { rejectWithValue }) => {
    try {
      if (!gradebar_id) throw new Error("gradebar_id is required!");

      const formData = new FormData();
      formData.append("gradebar_id", gradebar_id);
      formData.append(
        "gradebar_details",
        JSON.stringify(
          gradebar_details.map((g) => ({
            id: g.id,
            gradebar_name: g.gradebar_name || "",
          }))
        )
      );

      const res = await fetch(`https://ne-games.com/leaderBoard/api/user/updategradeBar`, {
        method: "POST",
        body: formData,
        headers: { APPKEY },
      });

      const data = await res.json();

      if (data.status !== 200) return rejectWithValue(data.message || "Failed to update gradebar");

      // Always return local updated details to avoid empty API array
      return {
        gradebar_details: gradebar_details,
        message: data.success_message || "Gradebar updated successfully",
      };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const gradebarSlice = createSlice({
  name: "gradebar",
  initialState: {
    gradebarDetails: [],
    preset: 10,
    loading: false,
    updating: false,
    error: null,
  },
  reducers: {
    updateLocalGradebarName: (state, action) => {
      const { updatedGrades } = action.payload;
      state.gradebarDetails = updatedGrades;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch gradebars
      .addCase(fetchGradebars.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchGradebars.fulfilled, (state, action) => {
        state.loading = false;
        state.gradebarDetails = action.payload.gradebarDetails;
        state.preset = action.payload.preset;
      })
      .addCase(fetchGradebars.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update gradebars
      .addCase(updategradeBar.pending, (state) => {
        state.updating = true;
        state.error = null;
      })
      .addCase(updategradeBar.fulfilled, (state, action) => {
        state.updating = false;
        state.gradebarDetails = action.payload.gradebar_details;
      })
      .addCase(updategradeBar.rejected, (state, action) => {
        state.updating = false;
        state.error = action.payload;
      });
  },
});

export const { updateLocalGradebarName } = gradebarSlice.actions;
export default gradebarSlice.reducer;