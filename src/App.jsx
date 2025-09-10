//membuat component
import PropsPage from "./components/PropsPage.tsx";
import ListItems from "./components/ListItems.tsx";
import Heading from "./components/Header.tsx";
import ButtonClick from "./components/Button.tsx";

function App() {
  return (
    <div>
      <Heading />
      <PropsPage nama="Golang" />
      <PropsPage nama="Vue" />
      <PropsPage />
      <ListItems />
      <ButtonClick />
    </div>
  );
}

export default App;
