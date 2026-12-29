const handleSessionExpired = () => {
  // 여러 요청이 동시에 401을 받아도 안내는 한 번만 보여줍니다.
  if (!sessionStorage.getItem("authenticatedUser")) {
    return;
  }

  sessionStorage.removeItem("authenticatedUser");

  alert("로그인이 만료되었습니다. 다시 로그인해 주세요.");

  window.location.assign("/");
};

const authFetch = async (uri, options) => {
  const response = await fetch(uri, options);

  if (response.status === 401) {
    handleSessionExpired();
  }

  return response;
};

export default authFetch;
