import { Routes, Route } from "react-router-dom";
import VideoTutorialHome from "./video-tutorial-home";
import UserDashboard from "./components/user/user-dashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<VideoTutorialHome />} />

      <Route
        path="/user/dashboard"
        element={<UserDashboard />}
      />
    </Routes>
  );
}

export default App;