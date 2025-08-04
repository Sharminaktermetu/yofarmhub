import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { tagTypesList } from '../tag-types';
import { envConfig } from '@/lib/helpers/envConfig';
import { getAuthToken } from '@/utils/helper/get_auth_token';

export const baseApi = createApi({
    reducerPath: 'api',
   baseQuery: fetchBaseQuery({
  baseUrl: envConfig.baseApi,
  prepareHeaders: (headers) => {
    const token = getAuthToken();
    const apiKey = envConfig.apiKey; // ← make sure this is defined in your envConfig

    if (token) {
      headers.set('Authorization', `${token}`);
    }

    if (apiKey) {
      headers.set('x-api-key', apiKey);
    }

    return headers;
  }
}),

    endpoints: () => ({}),
    tagTypes: tagTypesList
});
