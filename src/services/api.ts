import { accountsInstance } from "./axiosinstance";
import * as API from "./url";

const postRequest = async (url: any, body: any) => {
  const res = await accountsInstance.post(url, body);
  return res.data;
};

const getRequest = async (url: any, params = {}) => {
  const res = await accountsInstance.get(url, { params });
  return res.data;
};

export const sendBookingMessage = (body: any) =>
  postRequest(API.BOOKING_MESSAGE, body);
export const cvMessage = (body: any) =>
  postRequest(API.CV, body);
