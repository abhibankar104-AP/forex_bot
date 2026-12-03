const BASE_URL = "https://final-bot-backend-kkm3.onrender.com";


export const loginUser = async (username, password) => {
  const res = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  return res.json();
};

export const getMarket = async () => {
  const res = await fetch(`${BASE_URL}/market`);
  return res.json();
};

export const getStrategies = async () => {
  const res = await fetch(`${BASE_URL}/strategies`);
  return res.json();
};

export const startBot = async (username, symbol, strategy) => {
  const res = await fetch(`${BASE_URL}/bot/start`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, symbol, strategy }),
  });
  return res.json();
};

export const stopBot = async (username) => {
  const res = await fetch(`${BASE_URL}/bot/stop`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username }),
  });
  return res.json();
};

export const getTradeLogs = async () => {
  const res = await fetch(`${BASE_URL}/trades`);
  return res.json();
};




export const logoutUser = async (username) => {
  const res = await fetch(`${BASE_URL}/logout`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password: "" })
  });
  return res.json();
};


// export const loginUser = async (username, password) => {
//   const res = await fetch(`${BASE_URL}/login`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ username, password }),
//   });
//   return res.json();
// };

// export const logoutUser = async (username) => {
//   const res = await fetch(`${BASE_URL}/logout`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ username })
//   });
//   return res.json();
// };