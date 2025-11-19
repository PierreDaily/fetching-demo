import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import User from "./component/User";

const queryClient = new QueryClient();

export default function App() {
  const [userId, setUserId] = useState<number>(1);

  return (
    <QueryClientProvider client={queryClient}>
      <div style={{ padding: "20px", fontFamily: "system-ui" }}>
        <h1>User Details</h1>
        <div style={{ marginBottom: "20px" }}>
          <label>
            User ID:{" "}
            <input
              type="number"
              value={userId}
              onChange={(e) => setUserId(Number(e.target.value))}
              min="1"
              max="10"
              style={{ padding: "4px 8px" }}
            />
          </label>
        </div>
        <User id={userId} />
      </div>
    </QueryClientProvider>
  );
}
