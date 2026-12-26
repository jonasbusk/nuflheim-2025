import "./App.css";
import Team from "./Team";

function App() {
  return (
    <>
      <header>
        <h1>Nuflheim Team Draft List</h1>
      </header>
      <main>
        <Team />
      </main>
      <footer>
        <p>~ Nuflheim 2025 ~</p>
        <p>This is an unofficial and non-commercial fan website.</p>
        <p>
          Please report any issues on{" "}
          <a href="https://github.com/jonasbusk/nuflheim-2025" target="_blank">
            GitHub
          </a>
          .
        </p>
      </footer>
    </>
  );
}

export default App;
