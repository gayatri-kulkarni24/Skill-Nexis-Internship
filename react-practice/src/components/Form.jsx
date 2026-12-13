
import { useState } from "react";

function Form() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim() || !email.trim()) {
      setMessage("Please fill all fields.");
      return;
    }

    setMessage(`Welcome, ${name}! Your form is submitted.`);
    setName("");
    setEmail("");
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Contact Form</h2>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        required
      />

      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
      />

      <button type="submit" className="btn">
        Submit
      </button>

      {message && <p className="message">{message}</p>}
    </form>
  );
}

export default Form;
