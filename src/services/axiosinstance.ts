import axios from "axios";

const accountBaseURL = process.env.NEXT_PUBLIC_ACCOUNT_BASE_URL;
const accountApiKey = process.env.NEXT_PUBLIC_ACCOUNTS_API_KEY;
console.log(accountBaseURL);
console.log(accountApiKey);
export const accountsInstance = axios.create({
  baseURL: accountBaseURL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json, text/plain, */*",
    apiKey: accountApiKey,
  },
});

const onRequest = (request: any) => {
  const accessToken = JSON.parse(
    localStorage.getItem("access_token") as string,
  );
  request.headers.Authorization = `Bearer ${accessToken}` || "";
  return request;
};

const onRequestError = (error: any) => {
  return Promise.reject(error);
};

const onResponse = (response: any) => {
  return response;
};

const onResponseError = async (error: any) => {
  const statusCode = error.response?.status;
  // if (statusCode === 401) {
  //   sessionStorage.clear();
  //   localStorage.clear();
  //   setTimeout(() => {
  //     window.location.href = `/auth`;
  //   }, 500);
  // }

  return Promise.reject(error);
};

accountsInstance.interceptors.request.use(onRequest, onRequestError);
accountsInstance.interceptors.response.use(onResponse, onResponseError);
