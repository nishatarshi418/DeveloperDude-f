
// import {Route, BrowserRouter, Routes} from 'react-router-dom';
// import Login from './components/Login';
// import Body from './components/Body';
// import Profile from './components/Profile';
// import Feed from './components/Feed';
// import { Provider } from 'react-redux';
// import appStore from "./utils/appStore";
// import Connections from './components/Connections';
// import Requests from './components/Requests';

// const App = () => {
//   return (
//     <>
//     <Provider store={appStore}>
      
//     <BrowserRouter basename='/'>

//     <Routes>

//       <Route path='/' element={<Body/>}/>
//       <Route path='/login' element={<Login/>}/>
//       <Route path='/' element={<Feed/>}/>
//       <Route path='/profile' element={<Profile/>}/>
//       <Route path='/connections' element={<Connections/>}/>
//       <Route path='/requests' element={<Requests/>}/>


//     </Routes>

//     </BrowserRouter>
//     </Provider>


   
 

// </>
//   )
// }


// export default App

import { Route, BrowserRouter, Routes } from "react-router-dom";
import Login from "./components/Login";
import Body from "./components/Body";
import Profile from "./components/Profile";
import Feed from "./components/Feed";
import Connections from "./components/Connections";
import Requests from "./components/Requests";
import { Provider } from "react-redux";
import appStore from "./utils/appStore";

const App = () => {
  return (
    <Provider store={appStore}>
      <BrowserRouter>
        <Routes>

          {/* Layout with Navbar */}
          <Route path="/" element={<Body />}>
            <Route index element={<Feed />} />
            <Route path="login" element={<Login />} />
            <Route path="profile" element={<Profile />} />
            <Route path="connections" element={<Connections />} />
            <Route path="requests" element={<Requests />} />
          </Route>

        </Routes>
      </BrowserRouter>
    </Provider>
  );
};

export default App;



