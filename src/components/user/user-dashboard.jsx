import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaPlay,
  FaSearch,
  FaHome,
  FaVideo,
  FaList,
  FaHeart,
  FaClock,
  FaHistory,
  FaUpload,
  FaBell,
  FaEllipsisV,
} from "react-icons/fa";

function UserDashboard() {
  const [search, setSearch] = useState("");
  const [activeSection, setActiveSection] = useState("home");
  const navigate = useNavigate(); // LOGIN PAGE NAVIGATION

  const videos = [
    {
      title: "Java Full Stack Development Masterclass",
      category: "Java",
      playlist: "Backend Mastery",
      time: "14:35",
      date: "2 days ago",
      videos:
       <iframe width="1059" height="595" src="https://www.youtube.com/embed/vnSgM-JbmpE?list=PLVlQHNRLflP9WTnqLr3pl1VJ5z0cVSPha"></iframe>,
    },
    {
      title: "React UI Dashboard Project",
      category: "React",
      playlist: "Frontend UI",
      time: "10:20",
      date: "4 days ago",
      image:
        "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
    },
    {
      title: ".NET Web Application Bootcamp",
      category: ".NET",
      playlist: "Enterprise Apps",
      time: "18:45",
      date: "1 week ago",
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
    },
    {
      title: "Java Spring Boot REST API",
      category: "Java",
      playlist: "Backend Mastery",
      time: "16:50",
      date: "5 days ago",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    },
    {
      title: "React Advanced Components",
      category: "React",
      playlist: "Frontend UI",
      time: "12:15",
      date: "1 week ago",
      image:
        "https://images.unsplash.com/photo-1461749280684-dccba630e2f6",
    },
    {
      title: "ASP.NET Core MVC Project",
      category: ".NET",
      playlist: "Enterprise Apps",
      time: "20:30",
      date: "6 days ago",
      image:
        "https://images.unsplash.com/photo-1504639725590-34d0984388bd",
    },
  ];

  const favorites = videos.slice(0, 2);
  const watchLater = videos.slice(2, 4);
  const history = videos.slice(1, 5);

  const playlists = [...new Set(videos.map((video) => video.playlist))];

  const filteredVideos = videos.filter(
    (video) =>
      video.title.toLowerCase().includes(search.toLowerCase()) ||
      video.category.toLowerCase().includes(search.toLowerCase())
  );

  const menuItems = [
    {
      icon: <FaHome />,
      text: "Home",
      action: () => navigate("/"), // GO TO LOGIN / HOME PAGE
    },
    {
      icon: <FaVideo />,
      text: "All Videos",
      action: () => {
        setActiveSection("allVideos");
        setSearch("");
      },
    },
    {
      icon: <FaList />,
      text: "Playlists",
      action: () => {
        setActiveSection("playlists");
        setSearch("");
      },
    },
    {
      icon: <FaHeart />,
      text: "Favorites",
      action: () => {
        setActiveSection("favorites");
        setSearch("");
      },
    },
    {
      icon: <FaClock />,
      text: "Watch Later",
      action: () => {
        setActiveSection("watchLater");
        setSearch("");
      },
    },
    {
      icon: <FaHistory />,
      text: "History",
      action: () => {
        setActiveSection("history");
        setSearch("");
      },
    },
  ];

  return (
    <div
      className="d-flex text-white"
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #0f172a 0%, #111827 50%, #020617 100%)",
      }}
    >
      {/* SIDEBAR */}
      <div
        style={{
          width: "320px",
          background:
            "linear-gradient(180deg, #111827 0%, #1f2937 100%)",
          padding: "30px",
          minHeight: "100vh",
        }}
      >
        <h2 className="fw-bold mb-5" style={{ fontSize: "42px" }}>
          <FaPlay className="me-2 text-primary" />
          My Video Library
        </h2>

        {/* MENU */}
        <div className="d-flex flex-column gap-4">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={item.action}
              className="btn text-start rounded-4 py-3 px-4"
              style={{
                background:
                  (activeSection === "home" && item.text === "Home") ||
                  (activeSection === "allVideos" &&
                    item.text === "All Videos") ||
                  (activeSection === "playlists" &&
                    item.text === "Playlists") ||
                  (activeSection === "favorites" &&
                    item.text === "Favorites") ||
                  (activeSection === "watchLater" &&
                    item.text === "Watch Later") ||
                  (activeSection === "history" &&
                    item.text === "History")
                    ? "linear-gradient(90deg,#8b5cf6,#7c3aed)"
                    : "rgba(255,255,255,0.04)",
                color: "white",
                border: "none",
                fontSize: "22px",
              }}
            >
              <span className="me-3">{item.icon}</span>
              {item.text}
            </button>
          ))}
        </div>

        <hr className="my-5 text-secondary" />

        {/* CATEGORIES */}
        <h5 className="text-uppercase text-secondary mb-4">
          Categories
        </h5>

        <div className="d-flex flex-column gap-3">
          {["Java", "React", ".NET"].map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSearch(cat);
                setActiveSection("allVideos");
              }}
              className="btn text-start text-light p-0"
              style={{
                fontSize: "22px",
                background: "transparent",
                border: "none",
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-grow-1 p-5">
        {/* TOPBAR */}
        <div className="d-flex justify-content-between align-items-center mb-5">
          <div className="input-group" style={{ width: "55%" }}>
            <span className="input-group-text bg-dark text-white border-secondary">
              <FaSearch />
            </span>

            <input
              type="text"
              className="form-control bg-dark text-white border-secondary"
              placeholder="Search Java, React, .NET videos..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setActiveSection("allVideos");
              }}
            />
          </div>

          <div className="d-flex align-items-center gap-3">
            <button
              className="btn px-4 py-3 rounded-4"
              style={{
                background:
                  "linear-gradient(90deg,#8b5cf6,#7c3aed)",
                color: "white",
                border: "none",
              }}
            >
              <FaUpload className="me-2" />
              Upload
            </button>

            <button className="btn btn-outline-light rounded-circle">
              <FaBell />
            </button>
          </div>
        </div>

        {/* SECTION RENDERING */}
        {activeSection === "home" && (
          <>
            <h1 className="fw-bold mb-4">Welcome Back!</h1>
            <h2 className="fw-bold mb-4">Continue Watching</h2>

            <div className="row g-4">
              {videos.slice(0, 4).map((video, index) => (
                <div className="col-md-3" key={index}>
                  <VideoCard video={video} />
                </div>
              ))}
            </div>
          </>
        )}

        {activeSection === "allVideos" && (
          <>
            <h2 className="fw-bold mb-4">All Videos</h2>
            <div className="row g-4">
              {filteredVideos.map((video, index) => (
                <div className="col-md-4 col-lg-3" key={index}>
                  <VideoCard video={video} />
                </div>
              ))}
            </div>
          </>
        )}

        {activeSection === "playlists" && (
          <>
            <h2 className="fw-bold mb-4">Playlists</h2>
            <div className="row g-4">
              {playlists.map((playlist, index) => (
                <div className="col-md-4" key={index}>
                  <div
                    className="card border-0 text-white p-4"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      borderRadius: "22px",
                    }}
                  >
                    <h4>{playlist}</h4>
                    <p>
                      {
                        videos.filter(
                          (video) => video.playlist === playlist
                        ).length
                      } Videos
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {activeSection === "favorites" && (
          <VideoSection title="Favorites" videos={favorites} />
        )}

        {activeSection === "watchLater" && (
          <VideoSection title="Watch Later" videos={watchLater} />
        )}

        {activeSection === "history" && (
          <VideoSection title="History" videos={history} />
        )}
      </div>
    </div>
  );
}

function VideoSection({ title, videos }) {
  return (
    <>
      <h2 className="fw-bold mb-4">{title}</h2>
      <div className="row g-4">
        {videos.map((video, index) => (
          <div className="col-md-4 col-lg-3" key={index}>
            <VideoCard video={video} />
          </div>
        ))}
      </div>
    </>
  );
}

function VideoCard({ video }) {
  return (
    <div
      className="card border-0 text-white h-100"
      style={{
        background: "rgba(255,255,255,0.05)",
        borderRadius: "22px",
        overflow: "hidden",
      }}
    >
      <div className="position-relative">
        <img
          src={`${video.image}?w=600`}
          alt={video.title}
          style={{
            width: "100%",
            height: "220px",
            objectFit: "cover",
          }}
        />

        <span className="position-absolute bottom-0 end-0 bg-dark px-3 py-1 m-2 rounded">
          {video.time}
        </span>
      </div>

      <div className="card-body">
        <h5 className="fw-bold">{video.title}</h5>
        <small className="text-light">
          {video.category} • {video.date}
        </small>

        <div className="d-flex justify-content-end mt-3">
          <FaEllipsisV />
        </div>
      </div>
    </div>
  );
}

export default UserDashboard;
