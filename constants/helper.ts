const apiAuthKeys = process.env.EXPO_PUBLIC_API_READ_ACCESS_TOKEN_KEY_TM_DB;
export const basePathImageW500 = process.env.EXPO_PUBLIC_BASE_PATH_IMAGE_W500;
export const basePathImageOriginal =
  process.env.EXPO_PUBLIC_BASE_PATH_IMAGE_ORIGINAL;

export const authHeaders = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${apiAuthKeys}`,
  },
};
