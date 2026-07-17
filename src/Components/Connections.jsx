import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addConnection, removeConnection } from "../utils/connectionSlice";
import Chat from "./Chat";

const Connections = () => {
  const connections = useSelector((store) => store.connection);
  const currentUser = useSelector((store) => store.user);
  const [activeChatUser, setActiveChatUser] = useState(null);
  const dispatch = useDispatch();

  const fetchConnections = async () => {
    try {
      dispatch(removeConnection());
      const res = await axios.get(BASE_URL + "/user/connections", {
        withCredentials: true,
      });
      dispatch(addConnection(res.data.data));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchConnections();
  }, []);

  if (!connections) return null;

  if (connections.length === 0)
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
        <div className="card bg-base-300 w-full max-w-md shadow-2xl p-8 border border-gray-800 text-center animate-fade-in">
          <div className="text-6xl mb-4">💔</div>
          <h2 className="text-2xl font-bold text-white mb-2">No Connections</h2>
          <p className="text-gray-400">
            You haven't matched with any developers yet. Keep swiping on the feed to find matches!
          </p>
        </div>
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="font-extrabold text-4xl text-center mb-8 bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
        My Matches ({connections.length})
      </h1>

      <div className="flex flex-col lg:flex-row gap-8 items-start justify-center">
        
        {/* Connections List */}
        <div className="flex-1 w-full space-y-4">
          {connections.map((connection) => {
            const { _id, firstName, lastName, photoURL, age, gender, about } =
              connection;
            const isActive = activeChatUser?._id === _id;

            return (
              <div
                key={_id}
                onClick={() => setActiveChatUser(connection)}
                className={`flex items-center justify-between p-4 rounded-2xl bg-base-300 border shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "border-green-500 bg-base-300/80 shadow-green-500/5"
                    : "border-gray-800 hover:border-green-500/30"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="avatar">
                    <div className="w-14 h-14 rounded-full border border-gray-700 overflow-hidden">
                      <img
                        alt={`${firstName} ${lastName}`}
                        className="object-cover w-full h-full"
                        src={photoURL}
                      />
                    </div>
                  </div>
                  <div className="text-left">
                    <h2 className="font-bold text-lg text-white">
                      {firstName} {lastName}
                    </h2>
                    {age && gender && (
                      <p className="text-xs text-gray-400 font-semibold mb-1">
                        {age} • {gender}
                      </p>
                    )}
                    <p className="text-xs text-gray-350 line-clamp-1 max-w-sm">
                      {about || "No bio specified."}
                    </p>
                  </div>
                </div>

                <button
                  className={`btn btn-sm rounded-xl px-4 font-semibold transition ${
                    isActive
                      ? "btn-success text-white"
                      : "btn-outline border-green-500/40 text-green-400 hover:bg-green-500 hover:text-white"
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveChatUser(connection);
                  }}
                >
                  Chat 💬
                </button>
              </div>
            );
          })}
        </div>

        {/* Real-time Chat Container */}
        {activeChatUser && currentUser && (
          <div className="w-full lg:w-[480px] shrink-0 lg:sticky lg:top-24 flex justify-center">
            <Chat
              targetUser={activeChatUser}
              currentUser={currentUser}
              onClose={() => setActiveChatUser(null)}
            />
          </div>
        )}

      </div>
    </div>
  );
};

export default Connections;
