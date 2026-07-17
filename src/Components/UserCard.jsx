import axios from "axios";
import React from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { removeUserFromFeed } from "../utils/feedSlice";

const UserCard = ({ user }) => {
  console.log(user);
  const dispatch = useDispatch();
  const { _id, firstName, lastName, age, gender, about, photoURL, skills } =
    user;

  console.log("Extracted Skills:", skills); // Debugging

  const handleSendRequest = async (status, userId) => {
    try {
      const res = await axios.post(
        BASE_URL + "/request/send/" + status + "/" + userId,
        {},
        {
          withCredentials: true,
        }
      );
      dispatch(removeUserFromFeed(userId));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="card bg-base-350 w-96 border border-gray-800 shadow-2xl rounded-3xl overflow-hidden hover:shadow-primary/10 transition-all duration-300 transform hover:-translate-y-1">
      <figure className="relative h-80 w-full overflow-hidden bg-neutral">
        <img 
          src={photoURL} 
          alt={`${firstName} ${lastName}`} 
          className="w-full h-full object-cover object-top"
        />
        {gender && (
          <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-green-450 border border-white/10 uppercase tracking-wider">
            {gender}
          </div>
        )}
      </figure>
      <div className="card-body p-6">
        <div className="flex items-baseline justify-between">
          <h2 className="card-title text-2xl font-extrabold text-white">
            {firstName} {lastName}
          </h2>
          {age && <span className="text-xl font-bold text-gray-400">{age}</span>}
        </div>
        <p className="text-gray-300 text-sm mt-2 leading-relaxed italic">
          "{about || "No bio yet."}"
        </p>
        
        {skills && skills.filter(s => s && s.trim()).length > 0 && (
          <div className="mt-4">
            <h3 className="font-bold text-xs uppercase tracking-wider text-gray-500 mb-2">
              Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills
                .filter(skill => skill && skill.trim())
                .map((skill, index) => (
                  <span
                    key={index}
                    className="badge badge-outline border-green-500/30 text-green-400 font-medium px-3 py-2.5 text-xs rounded-xl"
                  >
                    {skill.trim()}
                  </span>
                ))}
            </div>
          </div>
        )}
        
        <div className="card-actions justify-between mt-6 pt-4 border-t border-gray-800">
          <button
            className="btn btn-ghost hover:bg-red-950/20 text-red-500 rounded-2xl flex-1 mr-2"
            onClick={() => handleSendRequest("ignored", _id)}
          >
            🚫 Ignore
          </button>
          <button
            className="btn btn-primary shadow-lg shadow-primary/20 rounded-2xl flex-1 ml-2"
            onClick={() => handleSendRequest("intrested", _id)}
          >
            💖 Interested
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
