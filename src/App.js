
import './App.css';
import {Route, Routes} from 'react-router-dom'
import Dashboard from './components/dashboard';
import { Submission } from './components/submission';
import {Provider} from 'react-redux'
import { store } from './helpers/store';
import { Material } from './components/material';
import { Navbar } from './components/navbar';

function App() {
  return (
    <div className="App">
     <Provider store={store}>
      <Navbar/>
<Routes>
<Route path='/' element={<Dashboard/>}/>
<Route path='/submission' element={<Submission/>}/>
<Route path='/mui' element={<Material/>}/>
</Routes>
     </Provider>

    </div>
  );
}

export default App;
