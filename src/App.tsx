import { useState } from "react";
import User from "./component/User";

export default function App() {
  const [userId, setUserId] = useState<number>(1);

  return (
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
  );
}
