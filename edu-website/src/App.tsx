import React, { useEffect } from 'react';
import logo from './logo.svg';
import './App.css';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Courses from './pages/Courses';
import Login from './pages/Login';
import CourseDetails from './pages/CourseDetails';
import ResetPassword from './pages/ResetPassword';
import ForgotPassword from './pages/ForgotPassword';
import PaymentSuccess from './components/PaymentSuccess';
import PaymentCancel from './components/PaymentCancel';
// import TutorialPage from './pages/TutorialPage';
import FooterSection from './components/FooterSection';
import TopicPage from './pages/TopicPage';
import CourseIndexPage from './pages/CourseIndexPage';
// import SubtopicPage from './pages/SubtopicPage';

function App() {

  // Temporary fix - add this to your main App component or index.tsx
useEffect(() => {
  try {
    const storedUser = localStorage.getItem("user");
    if (storedUser && !storedUser.startsWith("{")) {
      console.log("Cleaning up invalid user data:", storedUser);
      localStorage.removeItem("user");
    }
  } catch (error) {
    console.error("Cleanup error:", error);
  }
}, []);

  return (
    <div className="App">
      <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/courses" element={<Courses/>} />
        <Route path='/courses/:id' element={<CourseDetails/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/forgot-password" element={<ForgotPassword />} />
<Route path="/reset-password/:token" element={<ResetPassword />} />
<Route path="/payment-success" element={<PaymentSuccess />} />
<Route path="/payment-cancel" element={<PaymentCancel />} />
<Route path="/tutorial/:language" element={<CourseIndexPage />} />
<Route path="/tutorial/:language/:topic" element={<TopicPage />} />
<Route path="/tutorial/:language/subtopic/:mainTopic/:subtopic" element={<TopicPage />} />
      </Routes>
      <FooterSection/>
    </Router>
    </div>
  );
}

export default App;
