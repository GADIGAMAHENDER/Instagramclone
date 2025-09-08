import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import InstagramLogin from "./components/InstagramLogin";
import InstagramRegisteration from "./components/InstagramRegisteration";
import "./App.css";
import UploadPost from "./components/UploadPost";
import ProtectedRoute from "./components/ProtectedRoute";
import JWTDecoder from "./components/JWTDecoder";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<InstagramLogin />} />
        <Route path="/register" element={<InstagramRegisteration />} />
        <Route path="/UploadPost" element={<UploadPost />}></Route>
        
        <Route path="/uploadpost" element={ <ProtectedRoute><UploadPost /></ProtectedRoute>} />
         <Route path="/decode" element={<JWTDecoder />} />
      </Routes>
    </Router>
  );
};

export default App;
