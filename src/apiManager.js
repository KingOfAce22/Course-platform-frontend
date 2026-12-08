
import retry from "async-retry";
import Axios from "./api";

const executeRequest = async (config) => {
  try {
    return await retry(
      async () => {
        return await Axios(config);
      },
      {
        retries: 0,
      }
    );
  } catch (error) {
    console.error(
      `API request failed: ${config.method?.toUpperCase()} ${config.url}`,
      error
    );

    throw error;
  }
};

export const fetch_retry_post = async (
  endpoint,
  payload = {},
  headers = {}
) => {
  return executeRequest({
    url: endpoint,
    method: "post",
    data: payload,
    headers,
  });
};

export const fetch_retry_put = async (
  endpoint,
  payload = {},
  headers = {}
) => {
  return executeRequest({
    url: endpoint,
    method: "put",
    data: payload,
    headers,
  });
};

export const fetch_retry_patch = async (
  endpoint,
  payload = {},
  headers = {}
) => {
  return executeRequest({
    url: endpoint,
    method: "patch",
    data: payload,
    headers,
  });
};

export const fetch_retry_delete = async (
  endpoint,
  payload = undefined,
  headers = {}
) => {
  return executeRequest({
    url: endpoint,
    method: "delete",
    ...(payload !== undefined ? { data: payload } : {}),
    headers,
  });
};

export const fetch_retry_get = async (
  endpoint,
  params = {},
  headers = {}
) => {
  return executeRequest({
    url: endpoint,
    method: "get",
    params,
    headers,
  });
};
