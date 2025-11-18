const parseJwt = (token:any) => {
  if (!token) return;
  var base64Url = token.split('.')[1];
  var base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
  var jsonPayload = window.atob(base64);

  return JSON.parse(jsonPayload);
};

const hasTokenExpired = (xTokenJSON: any, rTokenJSON:any) => {
  if (!xTokenJSON || !rTokenJSON) return true;

  const xExpiry = xTokenJSON?.exp
  const rExpiry = rTokenJSON?.exp
  return Date.now() > xExpiry * 1000 && Date.now() > rExpiry * 1000;
};

const isLoggedIn = () => {
  const xToken = typeof window !== "undefined" && localStorage.getItem("token");
  const rToken = typeof window !== "undefined" && localStorage.getItem("refreshToken");

  const xTokenJSON = xToken ? parseJwt(xToken) : null;
  const rTokenJSON = rToken ? parseJwt(rToken) : null;

  const isExpired = hasTokenExpired(xTokenJSON, rTokenJSON);

  return !isExpired
}

export { parseJwt, isLoggedIn };