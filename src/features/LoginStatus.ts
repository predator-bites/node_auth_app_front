import {
  asyncThunkCreator,
  buildCreateSlice,
  type PayloadAction,
} from '@reduxjs/toolkit';

const customCreateSlice = buildCreateSlice({
  creators: { asyncThunk: asyncThunkCreator },
});
type InitialLoginState = {
  loginStatus: boolean;
};
const initialState: InitialLoginState = { loginStatus: false };

export const loginSlice = customCreateSlice({
  name: 'loginStatus',
  initialState,
  reducers(create) {
    return {
      set: create.reducer((state, { payload }: PayloadAction<boolean>) => {
        state.loginStatus = payload;
      }),
    };
  },
});
