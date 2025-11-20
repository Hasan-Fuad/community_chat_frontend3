import React, { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";
import "./profile.styles.css";
import Post from "../components/Post.jsx";

export default function ProfilePage() {
    const [user, setUser] = useState(null);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    //mock posts
    const posts = [ { id: 1, user: "Karim", date: "09/11/25 01:33", text: "Just finished a new React project!", }, { id: 2, user: "Karim", date: "08/11/25 17:45", text: "Dark mode just hits different.", }, { id: 3, user: "Karim", date: "07/11/25 10:22", text: "Sometimes simplicity is the ultimate sophistication.", }, ];

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await axiosClient.get("/auth/profile");
                console.log(res);
                const { user, profile } = res.data.data;
                setUser(user);
                setProfile(profile);
            } catch (err) {
                console.error(err);
                setError("Failed to load profile");
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    if (loading) {
        return (
            <div className="profile-layout">
                <p style={{ textAlign: "center", marginTop: "3rem" }}>Loading profile...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="profile-layout">
                <p style={{ color: "red", textAlign: "center" }}>{error}</p>
            </div>
        );
    }

    if (!user || !profile) {
        return (
            <div className="profile-layout">
                <p style={{ textAlign: "center" }}>No profile data found.</p>
            </div>
        );
    }

    return (
        <div className="profile-layout">
            <aside className="profile-sidebar">
                <div className="user-card">
                    <div className="user-avatar-wrapper">
                        <img
                            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=0f5ff5&color=fff`}
                            alt={user.name}
                            className="user-avatar"
                        />
                    </div>
                    <h2 className="user-name">{user.name}</h2>
                    <p className="user-bio">{profile.bio || "No bio yet."}</p>

                    <div className="user-stats">
                        <div>
                            <strong>{profile.posts || 0}</strong>
                            <span>Posts</span>
                        </div>
                        <div>
                            <strong>{profile.followers || 0}</strong>
                            <span>Followers</span>
                        </div>
                        <div>
                            <strong>{profile.following || 0}</strong>
                            <span>Following</span>
                        </div>
                    </div>

                    <div>
                        <div className="info-field">
                            <strong>Email:</strong> <span>{user.email} </span>
                        </div>
                        <div className="info-field">
                            <strong>Joined:</strong> {new Date(user.createdAt || Date.now()).toLocaleDateString()}
                        </div>
                    </div>

                    <button className="edit-btn">Edit Profile</button>
                </div>
            </aside>

            <main className="profile-content">
                <div className="profile-header">
                    <h3 className="section-title">Recent Posts</h3>
                    <div className="divider"></div>
                </div>

                {posts.map((post) => ( <Post key={post.id} user={post.user} text={post.text} date={post.date} /> ))}

            </main>
        </div>
    );
}
