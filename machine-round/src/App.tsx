import "./App.css";
import KeyPressCOmponent from "./components/KeyPressCOmponent";

function App() {
  const data = { first: "Ram", second: "Kumar", third: "King", fourth: "Prem" };
  return (
    <>
      <KeyPressCOmponent data={data} />
    </>
  );
}

export default App;
