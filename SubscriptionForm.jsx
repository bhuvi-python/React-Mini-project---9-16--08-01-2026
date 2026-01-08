import { useState } from "react";

function SubscriptionForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!name || !email) {
      setError("Name and Email are required!");
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Enter a valid email!");
    } else if (!agree) {
      setError("You must agree to the terms!");
    } else {
      setError("");
      alert("Subscribed Successfully!");
      setName("");
      setEmail("");
      setAgree(false);
    }
  };

  return (
    <div>
      <h2>Subscription Form</h2>

      <form onSubmit={handleSubscribe}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: "8px", width: "250px", marginBottom: "10px" }}
        />
        <br />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ padding: "8px", width: "250px", marginBottom: "10px" }}
        />
        <br />

        <label>
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
            style={{ marginRight: "8px" }}
          />
          I agree to the terms & conditions
        </label>

        <br /><br />

        <button
          type="submit"
          disabled={!agree}
          style={{
            padding: "8px 15px",
            background: agree ? "#4CAF50" : "gray",
            cursor: agree ? "pointer" : "not-allowed",
            color: "white",
            border: "none",
            borderRadius: "5px"
          }}
        >
          Subscribe
        </button>
      </form>

      {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
    </div>
  );
}

export default SubscriptionForm;
