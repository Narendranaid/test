import Main from "./Components/Main";
import './App.css';
import data from './data';
const allCats=data.map((item)=>
    <Main data={item}/>
  );
const App=()=>{
  return (
    <section>
    {allCats}
    </section>
  )
}
export default App;