import React, { useState } from "react";
import UserCard from "./UserCard";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";

const EditProfile = ({ user }) => {
  const [firstName, setFirstname] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [photoURL, setPhotoURL] = useState(user.photoURL);
  const [age, setAge] = useState(user.age || "");
  const [gender, setGender] = useState(user.gender || "");
  const [about, setAbout] = useState(user.about || "");
  const [skills, setSkills] = useState(user.skills || []);
  const [skillInput, setSkillInput] = useState("");
  const [error, setError] = useState("");
  const [showToast, setShowToast] = useState(false);
  
  // Password change states
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");

  const dispatch = useDispatch();

  const saveProfile = async () => {
    setError("");
    try {
      const res = await axios.post(
        BASE_URL + "/profile/edit",
        {
          firstName,
          lastName,
          photoURL,
          age,
          gender,
          about,
          skills,
        },
        {
          withCredentials: true,
        }
      );
      dispatch(addUser(res.data.data));
      setShowToast(true);
      setTimeout(() => {
        setShowToast(false);
      }, 3000);
    } catch (error) {
      setError(error.response?.data || error.message);
    }
  };

  const handleAddSkill = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      const val = skillInput.trim();
      if (val && !skills.includes(val)) {
        setSkills([...skills, val]);
      }
      setSkillInput("");
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setSkills(skills.filter((s) => s !== skillToRemove));
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setPasswordError("");
    setPasswordSuccess("");

    if (newPassword !== confirmPassword) {
      setPasswordError("Passwords do not match");
      return;
    }

    try {
      await axios.patch(
        BASE_URL + "/profile/password",
        { currentPassword, newPassword },
        { withCredentials: true }
      );
      setPasswordSuccess("Password updated successfully!");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setPasswordError(err.response?.data || err.message);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-8 justify-center items-start">
        
        {/* Left Side: Forms Column */}
        <div className="flex-1 w-full flex flex-col gap-6">
          
          {/* Edit Profile Form */}
          <div className="card bg-base-300 border border-gray-800 shadow-2xl rounded-3xl">
            <div className="card-body p-8">
              <h2 className="card-title text-2xl font-bold text-white mb-6">
                Edit Profile
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="form-control w-full">
                  <div className="label">
                    <span className="label-text font-semibold">First Name</span>
                  </div>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstname(e.target.value)}
                    className="input input-bordered w-full rounded-xl"
                  />
                </label>

                <label className="form-control w-full">
                  <div className="label">
                    <span className="label-text font-semibold">Last Name</span>
                  </div>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="input input-bordered w-full rounded-xl"
                  />
                </label>

                <label className="form-control w-full">
                  <div className="label">
                    <span className="label-text font-semibold">Age</span>
                  </div>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="input input-bordered w-full rounded-xl"
                  />
                </label>

                <label className="form-control w-full">
                  <div className="label">
                    <span className="label-text font-semibold">Gender</span>
                  </div>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="select select-bordered w-full rounded-xl"
                  >
                    <option value="" disabled>Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Others">Others</option>
                  </select>
                </label>
              </div>

              <label className="form-control w-full mt-4">
                <div className="label">
                  <span className="label-text font-semibold">Photo URL</span>
                </div>
                <input
                  type="text"
                  value={photoURL}
                  onChange={(e) => setPhotoURL(e.target.value)}
                  className="input input-bordered w-full rounded-xl"
                />
              </label>

              {/* Tag-Based Skills Input */}
              <label className="form-control w-full mt-4">
                <div className="label">
                  <span className="label-text font-semibold">Skills (press Enter or Comma to add)</span>
                </div>
                <input
                  type="text"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={handleAddSkill}
                  placeholder="e.g. React, Node, Python"
                  className="input input-bordered w-full rounded-xl"
                />
                <div className="flex flex-wrap gap-2 mt-3">
                  {skills.map((skill, index) => (
                    <span
                      key={index}
                      className="badge badge-primary gap-1 px-3 py-3 rounded-lg text-xs font-semibold text-white"
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(skill)}
                        className="text-xs font-bold hover:text-red-400 ml-1 transition"
                      >
                        ✕
                      </button>
                    </span>
                  ))}
                </div>
              </label>

              <label className="form-control w-full mt-4">
                <div className="label">
                  <span className="label-text font-semibold">About</span>
                </div>
                <textarea
                  placeholder="Tell other devs about yourself..."
                  value={about}
                  onChange={(e) => setAbout(e.target.value)}
                  className="textarea textarea-bordered w-full rounded-xl h-24"
                />
              </label>

              {error && <p className="text-red-500 text-sm mt-4 text-center">{error}</p>}

              <div className="card-actions justify-end mt-6">
                <button className="btn btn-primary rounded-xl px-6" onClick={saveProfile}>
                  Save Profile
                </button>
              </div>
            </div>
          </div>

          {/* Change Password Card */}
          <div className="card bg-base-300 border border-gray-800 shadow-2xl rounded-3xl">
            <div className="card-body p-8">
              <h2 className="card-title text-2xl font-bold text-white mb-6">
                Security & Password
              </h2>
              
              <form onSubmit={handlePasswordChange} className="space-y-4">
                <label className="form-control w-full">
                  <div className="label">
                    <span className="label-text font-semibold">Current Password</span>
                  </div>
                  <input
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="input input-bordered w-full rounded-xl"
                    required
                  />
                </label>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="form-control w-full">
                    <div className="label">
                      <span className="label-text font-semibold">New Password</span>
                    </div>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="input input-bordered w-full rounded-xl"
                      required
                    />
                  </label>

                  <label className="form-control w-full">
                    <div className="label">
                      <span className="label-text font-semibold">Confirm New Password</span>
                    </div>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="input input-bordered w-full rounded-xl"
                      required
                    />
                  </label>
                </div>

                {passwordError && (
                  <p className="text-red-500 text-sm text-center mt-2">{passwordError}</p>
                )}
                {passwordSuccess && (
                  <p className="text-green-500 text-sm text-center mt-2">{passwordSuccess}</p>
                )}

                <div className="card-actions justify-end mt-6">
                  <button type="submit" className="btn btn-neutral rounded-xl px-6">
                    Change Password
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>

        {/* Right Side: Live Preview Card */}
        <div className="w-full lg:w-96 flex flex-col items-center gap-4 sticky top-24">
          <span className="text-xs uppercase tracking-widest font-extrabold text-gray-500 bg-gray-900 border border-gray-800 px-3 py-1.5 rounded-full shadow-sm">
            Live Preview
          </span>
          <UserCard
            user={{ firstName, lastName, photoURL, about, age, gender, skills }}
          />
        </div>

      </div>

      {showToast && (
        <div className="toast toast-top toast-center pt-20 z-50">
          <div className="alert alert-success shadow-lg rounded-xl">
            <span className="font-semibold text-white">Profile updated successfully!</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditProfile;
