import { useState, useEffect } from "react";
import Profile from "./Profile";
import FetchData from "./components/FetchData";

const skills = ["HTML", "CSS", "JavaScript", "React"];
const users = [
  { id: 1, name: "Ezra", role: "Developer" },
  { id: 2, name: "Alex", role: "Designer" }
];

function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");
  const [user, setUser] = useState({
    name: "Ezra",
    role: "Developer"
  });
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(true);

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [increment, setIncrement] = useState(0);

  useEffect(() => {
    console.log("Count changed", count);
  }, [count]);

  useEffect(() => {
    console.log("Component mounted");
  }, []);

  const handleClick = () => {
    console.log("Button clicked");
  };

  const handleSubmit = e => {
    e.preventDefault();

    if (!email) {
      setMessage("Email is required!");
    } else {
      setMessage("Form submitted successfully");
      setEmail("");
    }
  };

  return (
    <div>
      <h1>My React App</h1>
      <Profile name="Ezra" role="Full Stack Developer" />
      <Profile name="Alex" role="Frontend Developer" />
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
      <button onClick={() => setCount(0)}>Reset</button>
      <input type="text" value={name} onChange={e => setName(e.target.value)}/>
      <p>Hello {name}</p>
      <button onClick={() => setUser({...user, role: "Full Stack Developer"})}>{user.role}</button>
      <ul>
        {skills.map((skill, index) => {
          <li key={index}>{skill}</li>
        })}
      </ul>
      <div>
        {users.map(user => (
          <div key={user.id}>
            <h2>{user.name}</h2>
            <p>{user.role}</p>
          </div>
        ))}
      </div>
      {users.map(user => (
        <Profile
          key={user.id}
          name={user.name}
          role={user.role}
        />
      ))}

      <button onClick={() => setShow(!show)}>Toggle</button>
      {show && <p>This message is visible</p>}

      {loading ? <p>Loading...</p> : <p>Data loaded!</p>}
      <button onClick={() => setLoading(false)}>Load</button>

      <button onClick={handleClick}>Click Me</button>

      <form onSubmit={handleSubmit}>
        <input 
          type="email" 
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <button type="submit">Send</button>
      </form>
      {message && <p>{message}</p>}

      <button onClick={() => setIncrement(increment + 1)}>+{increment}</button>

      <FetchData />
    </div>
  );
}

export default App;