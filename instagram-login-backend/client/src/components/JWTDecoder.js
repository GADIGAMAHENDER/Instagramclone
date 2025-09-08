import React, { useState } from "react";

const JWTDecoder = () => {
  const [token, setToken] = useState("");
  const [decoded, setDecoded] = useState(null);
  const [error, setError] = useState("");

  const handleDecode = () => {
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      setDecoded(payload);
      setError("");
    } catch (err) {
      setError("Invalid JWT token");
      setDecoded(null);
    }
  };

  return (
    <div style={{ padding: "1rem", maxWidth: "500px", margin: "auto" }}>
      <h2>JWT Decoder</h2>
      <textarea
        rows="4"
        style={{ width: "100%" }}
        placeholder="Paste your JWT token here"
        value={token}
        onChange={(e) => setToken(e.target.value)}
      />
      <button onClick={handleDecode} style={{ marginTop: "1rem" }}>
        Decode
      </button>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {decoded && (
        <div style={{ marginTop: "1rem" }}>
          <h3>Decoded Payload:</h3>
          <pre>{JSON.stringify(decoded, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

export default JWTDecoder;
