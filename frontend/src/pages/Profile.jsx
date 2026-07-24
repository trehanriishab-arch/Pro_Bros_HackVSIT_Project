import { useEffect, useState } from "react";
import SideBar from "../components/SideBar";
import TopBar from "../components/TopBar";
import { useAuth } from "../context/AuthContext";
import { updateUser } from "../utils/storage";

function Profile() {
  const { user, refreshUser } = useAuth();

  const [profile, setProfile] = useState({
    name: "",
    age: "",
    college: "",
    degree: "",
    bio: "",
    skills: "",
    goal: "",
  });

  useEffect(() => {
    if (user) {
      setProfile({
        name: user.profile?.name || "",
        age: user.profile?.age || "",
        college: user.profile?.college || "",
        degree: user.profile?.degree || "",
        bio: user.profile?.bio || "",
        skills: Array.isArray(user.profile?.skills)
          ? user.profile.skills.join(", ")
          : "",
        goal: user.profile?.goal || "",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    const updatedUser = {
      ...user,
      profile: {
        ...profile,
        skills: profile.skills
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      },
    };

    updateUser(user.email, updatedUser);
    refreshUser();

    alert("Profile Saved Successfully!");
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen text-2xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-100">
      <SideBar />

      <div className="flex-1">
        <TopBar />

        <div className="p-8">

          <h1 className="text-3xl font-bold">
            My Profile
          </h1>

          <p className="text-slate-500 mt-2 mb-8">
            Complete your profile to personalize SustainEdu.
          </p>

          <div className="bg-white rounded-2xl shadow p-8">

            <div className="grid md:grid-cols-2 gap-6">

              <div>
                <label className="font-semibold">
                  Full Name
                </label>

                <input
                  className="w-full mt-2 border rounded-lg p-3"
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="font-semibold">
                  Email
                </label>

                <input
                  className="w-full mt-2 border rounded-lg p-3 bg-slate-100"
                  value={user.email}
                  disabled
                />
              </div>

              <div>
                <label className="font-semibold">
                  Age
                </label>

                <input
                  className="w-full mt-2 border rounded-lg p-3"
                  name="age"
                  value={profile.age}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="font-semibold">
                  College
                </label>

                <input
                  className="w-full mt-2 border rounded-lg p-3"
                  name="college"
                  value={profile.college}
                  onChange={handleChange}
                />
              </div>
                            <div>
                <label className="font-semibold">
                  Degree
                </label>

                <input
                  className="w-full mt-2 border rounded-lg p-3"
                  name="degree"
                  value={profile.degree}
                  onChange={handleChange}
                />
              </div>

            </div>

            <div className="mt-6">

              <label className="font-semibold">
                Bio
              </label>

              <textarea
                rows={4}
                className="w-full mt-2 border rounded-lg p-3"
                name="bio"
                value={profile.bio}
                onChange={handleChange}
              />

            </div>

            <div className="mt-6">

              <label className="font-semibold">
                Skills
              </label>

              <input
                className="w-full mt-2 border rounded-lg p-3"
                placeholder="Python, React, SQL"
                name="skills"
                value={profile.skills}
                onChange={handleChange}
              />

            </div>

            <div className="mt-6">

              <label className="font-semibold">
                Career Goal
              </label>

              <textarea
                rows={3}
                className="w-full mt-2 border rounded-lg p-3"
                name="goal"
                value={profile.goal}
                onChange={handleChange}
              />

            </div>

            <button
              onClick={handleSave}
              className="mt-8 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-lg font-semibold"
            >
              Save Profile
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Profile;