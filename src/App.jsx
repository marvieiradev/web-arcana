import { Outlet } from "react-router-dom";
import Header from "./components/header";
import Footer from "./components/footer";

function App() {
  return (
    <>
     <Header/>
      <main className="flex flex-col items-center bg-foreground text-background min-h-screen h-full">
        <Outlet className=""/>
      </main>
      <Footer/>
    </>
  );
}

export default App;
