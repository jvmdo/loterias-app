import { createAlova } from "alova";
import adapterFetch from "alova/fetch";

export const api = createAlova({
  baseURL: "https://loteriascaixa-api.herokuapp.com/api/",
  requestAdapter: adapterFetch(),

  // Add `/latest` to the end of the URL
  beforeRequest: (method) => {
    method.url += "/latest";
  },

  // Do some logic on request response
  responded: async (response: any) => {
    if (!response.ok) {
      console.error(response.statusText);
      throw new Error(response.statusText);
    }

    return await response.json();
  },
});
