import { useMutation, useQuery } from "react-query";
import { sendBookingMessage, cvMessage } from "./api";

const useDataQuery = (
  queryFn: any,
  queryKey: any,
  queryParam = null,
  options = {},
) => {
  const { data, isLoading, refetch, isSuccess } = useQuery(
    queryParam ? [queryKey, queryParam] : [queryKey],
    () => queryFn(...(Array.isArray(queryParam) ? queryParam : [queryParam])),
    {
      // @ts-ignore
      enabled: options.enabled ?? !!queryParam,
      ...options,
    },
  );
  return { data, isLoading, refetch, isSuccess };
};

const useDataMutation = (mutationFn: any, mutationKey: any, options = {}) => {
  const { mutate, isLoading, data } = useMutation(mutationFn, {
    mutationKey,
    ...options,
  });
  return { mutate, isLoading, data };
};

export const useSendBookingMessage = (options: any) =>
  useDataMutation(sendBookingMessage, "sendBookingMessage", options);

export const useSendCvMessage = (options: any) =>
  useDataMutation(cvMessage, "cvMessage", options);
