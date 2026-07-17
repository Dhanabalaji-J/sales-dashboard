import { useEffect, useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import API from "../../services/api";

const ProfileCard = () => {
  const [profile, setProfile] = useState({
    id: "",
    name: "",
    email: "",
    provider: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await API.get("/auth/profile");

      setProfile({
        id: res.data._id,
        name: res.data.name,
        email: res.data.email,
        provider: res.data.provider || "Local Account",
      });
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    try {
      setSaving(true);

      await API.put("/auth/profile", {
        name: profile.name,
        email: profile.email,
      });

      alert("Profile updated successfully.");
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Failed to update profile."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="settings-card">
        <h2>Loading Profile...</h2>
      </div>
    );
  }

  return (
    <div className="settings-card">

      <div className="profile-header">

        <div className="profile-avatar">
          <FaUserCircle />
        </div>

        <div className="profile-info">
          <h3>{profile.name}</h3>
          <p>{profile.email}</p>
        </div>

      </div>

      <div className="settings-form">

        <div>
          <label>Full Name</label>

          <input
            type="text"
            name="name"
            value={profile.name}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Email Address</label>

          <input
            type="email"
            name="email"
            value={profile.email}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>User ID</label>

          <input
            type="text"
            value={profile.id}
            disabled
          />
        </div>

        <div>
          <label>Login Provider</label>

          <input
            type="text"
            value={profile.provider}
            disabled
          />
        </div>

        <button
          className="save-btn"
          onClick={handleSave}
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>

      </div>

    </div>
  );
};

export default ProfileCard;