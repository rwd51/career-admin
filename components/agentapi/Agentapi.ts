import axios from 'axios';
import Router, { useRouter } from 'next/router';

axios.defaults.withCredentials = true

const agentApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_APP_BACKEND_URL,
  timeout: 300000000,
});


const handleLogout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('refreshToken');
  const router = useRouter();
  if (router.pathname !== '/'){
    Router.push('/');
  }
};

const setToken = (accessToken: any) => {
  localStorage.setItem('token', accessToken);

  agentApi.defaults.headers.common[
    "Authorization"
  ] = `Bearer ${accessToken}`;
}

const useRefreshToken = async () => {
  const refreshToken = localStorage.getItem('refreshToken');
  if (refreshToken == null) {
    handleLogout();
    throw 'no refresh token';
  }
  const payload = {
    refresh: refreshToken
  }
  const resp = await agentApi.post("admin/login/refresh/", payload);
  return resp?.data?.access
};

let isRefreshing = false;
let failedQueue: any[] = [];

// Add api-key and bearer token to all api calls
agentApi.interceptors.request.use(function (config) {
  const token = localStorage.getItem('token');
  config.headers['x-api-key'] = process.env.NEXT_PUBLIC_APP_API_KEY;
  if (token) {
    config.headers.Authorization = 'Bearer ' + token;
  }
  return config;
});

const processQueue = (error: any, token = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });

  failedQueue = [];
};


// Refresh token if we find 403 and logout if we find 401
agentApi.interceptors.response.use(
  (response) => {
    return response;
  },
  async function (error) {
    if (error?.response?.status === 401) {
      handleLogout()
    }
    if (error?.response?.status === 403 && error.response.data.code === 'token_not_valid') {
      const originalRequest = error.config;

      if (originalRequest._retry || originalRequest._queued) {
        return Promise.reject(error);
      }

      if (isRefreshing) {
        return new Promise(function (resolve, reject) {
          failedQueue.push({ resolve, reject })
        }).then(_token => {
          originalRequest._queued = true;
          return agentApi.request(originalRequest);
        }).catch(_err => {
          return Promise.reject(error); // Ignore refresh token request's "err" and return actual "error" for the original request
        })
      }

      originalRequest._retry = true;
      isRefreshing = true

      return new Promise((resolve, reject) => {
        useRefreshToken()
          .then((tokenData) => {
            setToken(tokenData);
            originalRequest.headers['Authorization'] = 'Bearer ' + tokenData.idToken;
            processQueue(null, tokenData.idToken);
            resolve(agentApi.request(originalRequest));
          })
          .catch((err) => {
            processQueue(err, null);
            reject(err);
          })
          .finally(() => {
            isRefreshing = false;
          })
      });

    }
    return Promise.reject(error);
  }
);

export default agentApi;
