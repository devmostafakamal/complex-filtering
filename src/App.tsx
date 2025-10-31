// import MainContent from "./components/MainContent";
import MainCopy from "./components/MainCopy";
import Sidebar from "./components/Sidebar";

function App() {
  return (
    <>
      <div className="flex h-screen max-w-[1450px] mx-auto">
        <Sidebar />
        <div className="flex justify-between flex-wrap rounded w-full">
          {/* <MainContent /> */}
          <MainCopy />
        </div>
      </div>
    </>
  );
}

export default App;
