import { useState, useEffect } from "react";
import {
  User,
  Mail,
  ShieldCheck,
  Calendar,
  Pencil,
  Lock,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import "./Profile.css";

export default function Profile() {
  const { user: currentUser, updateUser } = useAuth();

  const [user, setUser] = useState({
    name: "",
    email: "",
    provider: "Email",
  });

  const [showEditModal, setShowEditModal] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (currentUser) {
      setUser({
        name: currentUser.name || "",
        email: currentUser.email || "",
        provider: currentUser.provider || "Email",
      });
    }
  }, [currentUser]);

  const handleUpdateProfile = async () => {
    if (!user.name.trim() || !user.email.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${import.meta.env.VITE_API_URL || "/api"}/auth/profile`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: user.name,
            email: user.email,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      updateUser(data.user);

      setUser({
        name: data.user.name,
        email: data.user.email,
        provider: data.user.provider || "Email",
      });

      setShowEditModal(false);

      alert("✅ Profile updated successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to update profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-page">
      <div className="floating-icon icon1">💰</div>
      <div className="floating-icon icon2">📈</div>
      <div className="floating-icon icon3">📊</div>
      <div className="floating-icon icon4">💎</div>

      <div className="profile-card">
        <div className="avatar">
          {user.name ? user.name.charAt(0).toUpperCase() : "U"}
        </div>

        <h1>My Profile</h1>

        <p className="subtitle">
          Manage your account information
        </p>

        <div className="profile-info">
          <div className="info-box">
            <User />
            <div>
              <span>Name</span>
              <h3>{user.name}</h3>
            </div>
          </div>

          <div className="info-box">
            <Mail />
            <div>
              <span>Email</span>
              <h3>{user.email}</h3>
            </div>
          </div>

          <div className="info-box">
            <ShieldCheck />
            <div>
              <span>Login Method</span>
              <h3>{user.provider}</h3>
            </div>
          </div>

          <div className="info-box">
            <Calendar />
            <div>
              <span>Member Since</span>
              <h3>2026</h3>
            </div>
          </div>
        </div>

        <div className="profile-buttons">
          <button
            className="edit-btn"
            onClick={() => setShowEditModal(true)}
          >
            <Pencil size={18} />
            Edit Profile
          </button>

          <button className="password-btn">
            <Lock size={18} />
            Change Password
          </button>
        </div>
      </div>

      {showEditModal && (
        <div className="modal-overlay">
          <div className="edit-modal">
            <h2 className="modal-title">
                 <div className="title-icon">
                    <Pencil size={24} />
                        </div>

                    <span>Edit Profile</span>
                    </h2>

            <div className="form-group">
              <label>Name</label>

              <input
                type="text"
                value={user.name}
                onChange={(e) =>
                  setUser({
                    ...user,
                    name: e.target.value,
                  })
                }
              />
            </div>

            <div className="form-group">
              <label>Email</label>

              <input
                type="email"
                value={user.email}
                onChange={(e) =>
                  setUser({
                    ...user,
                    email: e.target.value,
                  })
                }
              />
            </div>

            <div className="modal-buttons">
              <button
                className="save-btn"
                onClick={handleUpdateProfile}
                disabled={loading}
              >
                {loading ? "Saving..." : "💾 Save Changes"}
              </button>

              <button
                className="cancel-btn"
                onClick={() => setShowEditModal(false)}
                disabled={loading}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}