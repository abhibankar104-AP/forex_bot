import { createContext, useState } from "react";

export const BotContext = createContext();

export function BotProvider({ children }) {
  const [botRunning, setBotRunning] = useState(false);
  const [symbol, setSymbol] = useState("EURUSD");
  const [strategy, setStrategy] = useState("Random");
  const [target, setTarget] = useState(null);
  const [stoploss, setStoploss] = useState(null);

  return (
    <BotContext.Provider value={{
      botRunning, setBotRunning,
      symbol, setSymbol,
      strategy, setStrategy,
      target, setTarget,
      stoploss, setStoploss
    }}>
      {children}
    </BotContext.Provider>
  );
}
