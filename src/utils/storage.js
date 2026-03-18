const TTL = 24 * 60 * 60 * 1000; // 24 hours

export const saveUser = (user) => {
  const data = {
    value: user,
    expiry: new Date().getTime() + TTL,
  };
  localStorage.setItem("user", JSON.stringify(data));
};

export const getUser = () => {
  const item = localStorage.getItem("user");
  if (!item) return null;

  const data = JSON.parse(item);

  if (new Date().getTime() > data.expiry) {
    localStorage.removeItem("user");
    return null;
  }

  return data.value;
};

export const clearUser = () => {
  localStorage.removeItem("user");
};