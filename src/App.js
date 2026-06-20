import Menu from "./components/Menu";
import recipes from "./data/recipes.json";

function App() {
  return <Menu recipes={recipes} />;
}

export default App;