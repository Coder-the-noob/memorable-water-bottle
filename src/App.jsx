import { Suspense } from "react";
import "./App.css";
import Bottles from "./components/bottles/bottles";

// const bottlesPromise = fetch("./bottole.json").then((res) => res.json());

const bottlesPromise = fetch("bottole.json").then((res) => res.json());

function App() {
  // const bottles = [
  //   {id: 1, name: 'pink nike bottle', price: 250, color:'pink' },
  //   {id: 2, name: 'pink nike bottle', price: 250, color:'pink' },
  //   {id: 3, name: 'pink nike bottle', price: 250, color:'pink' },
  //   {id: 4, name: 'pink nike bottle', price: 250, color:'pink' }
  // ]

  return (
    <>
      <h1>Buy Awesome Water Bottle</h1>
      <Suspense fallback={<h3>Bottles aree Loading.....</h3>}>
        <Bottles bottlesPromise={bottlesPromise}></Bottles>
      </Suspense>
    </>
  );
}

export default App;
