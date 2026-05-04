/*import { useState, useEffect, useRef, useMemo, useCallback, useReducer } from "react";

const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    default:
      return state;
  }
}

export default function App() {

  const [number, setNumber] = useState(1);


  useEffect(() => {
    console.log("Number changed:", number);
  }, [number]);


  const inputRef = useRef(null);


  const doubled = useMemo(() => {
    console.log("Calculating...");
    return number * 2;
  }, [number]);


  const focusInput = useCallback(() => {
    inputRef.current.focus();
  }, []);


  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div style={{ padding: 20 }}>
      <h1>React Hooks Demo</h1>


      <h2>useState + useEffect</h2>
      <button onClick={() => setNumber(number + 1)}>
        Increase Number ({number})
      </button>


      <h2>useMemo</h2>
      <p>Doubled Value: {doubled}</p>


      <h2>useRef + useCallback</h2>
      <input ref={inputRef} placeholder="Click button to focus" />
      <br />
      <button onClick={focusInput}>Focus Input</button>


      <h2>useReducer</h2>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: "increment" })}>+</button>
      <button onClick={() => dispatch({ type: "decrement" })}>-</button>
    </div>
  );
}*/

import Login from "./pages/Login";

export default function App() {
  return <Login />;
}