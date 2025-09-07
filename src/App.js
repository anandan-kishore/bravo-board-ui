import './App.css';
import Login from './pages/Login/Login';
import Logout from './pages/Logout/Logout';
import Home from './pages/Home/Home';
import RegisteredUsers from './pages/RegisteredUsers/RegisteredUsers';
import Register from './pages/Register/Register';
import PreAuthLayout from './components/PreAuthLayout';
import { Route, Routes, Navigate } from 'react-router-dom';
import PostAuthLayout from './components/PostAuthLayout';
import { BravoContextProvider } from './storage/BravoContext';

function App() {
  return (
    <div className="App">
      <BravoContextProvider>
        <Routes>
          <Route
            path="/"
            element={
              <PreAuthLayout>
                {/* <BravoContextProvider> */}
                <Login />
                {/* </BravoContextProvider> */}
              </PreAuthLayout>
            }
          ></Route>
          <Route
            path="/register"
            element={
              <PreAuthLayout>
                <Register />
              </PreAuthLayout>
            }
          ></Route>
          <Route
            path="/home"
            element={
              <PostAuthLayout>
                <Home />
              </PostAuthLayout>
            }
          ></Route>
          <Route
            path="/registeredUsers"
            element={
              <PostAuthLayout>
                <RegisteredUsers />
              </PostAuthLayout>
            }
          ></Route>
          <Route
            path="/logout"
            element={
              <PostAuthLayout>
                <Logout />
              </PostAuthLayout>
            }
          ></Route>
        </Routes>
      </BravoContextProvider>
    </div>
  );
}

export default App;
