
import { useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Card from "./components/Card";
import Button from "./components/Button";
import Form from "./components/Form";

import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  const students = [
    {
      id: 1,
      name: "Gayatri",
      course: "MCA",
      description: "Interested in Web Development."
    },
    {
      id: 2,
      name: "Ishwari",
      course: "MCA",
      description: "Interested in React Development."
    },
    {
      id: 3,
      name: "Snehal",
      course: "MCA",
      description: "Interested in Software Engineering."
    }
  ];

  return (
    <div className="app" id="home">

      <Header title="React Components Practice" />

      <main>
        <section className="hero">
          <h2>Reusable React Components</h2>
          <p>
            Practice React components, props, and state.
          </p>
        </section>

        <section id="cards">
          <h2 className="section-title">Student Cards</h2>

          <div className="cards-container">
            {students.map((student) => (
              <Card
                key={student.id}
                name={student.name}
                course={student.course}
                description={student.description}
              />
            ))}
          </div>
        </section>

        <section className="counter">
          <h2>Counter using State</h2>

          <h3>Count: {count}</h3>

          <Button
            text="Increment"
            onClick={() => setCount(count + 1)}
          />

          <Button
            text="Decrement"
            onClick={() => setCount(count - 1)}
          />

          <Button
            text="Reset"
            onClick={() => setCount(0)}
          />
        </section>

        <section id="contact">
          <Form />
        </section>
      </main>

      <Footer name="Guddu" />

    </div>
  );
}

export default App;
