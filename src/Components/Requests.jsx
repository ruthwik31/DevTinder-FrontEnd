import axios from "axios";
import React, { useEffect } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addRequests, removeRequest } from "../utils/requestSlice";

const Requests = () => {
  const dispatch = useDispatch();
  const requests = useSelector((store) => store.request);

  const reviewRequest = async (status, _id) => {
    try {
      await axios.post(
        BASE_URL + "/request/review" + "/" + status + "/" + _id,
        {},
        { withCredentials: true }
      );
      dispatch(removeRequest(_id));
    } catch (error) {
      console.log(error);
    }
  };

  const fetchRequests = async () => {
    try {
      const requestsRes = await axios.get(BASE_URL + "/user/requests/recieved", {
        withCredentials: true,
      });
      dispatch(addRequests(requestsRes.data.connectionRequests));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  if (!requests) return null;

  if (requests.length === 0)
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="card bg-base-300 w-96 shadow-xl p-8 border border-neutral-700 text-center animate-fade-in">
          <div className="text-6xl mb-4">📭</div>
          <h2 className="text-2xl font-bold text-gray-200 mb-2">No Requests</h2>
          <p className="text-gray-400">
            You don't have any pending requests. Swipe on the feed to discover matches!
          </p>
        </div>
      </div>
    );

  return (
    <div className="max-w-2xl mx-auto px-4 my-10">
      <h1 className="font-extrabold text-4xl text-center mb-8 bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
        Pending Requests ({requests.length})
      </h1>
      
      <div className="space-y-4">
        {requests.map((request) => {
          const { _id, firstName, lastName, photoURL, age, gender, about } =
            request.fromUserId;

          return (
            <div
              key={request._id}
              className="flex flex-col sm:flex-row items-center justify-between p-5 rounded-2xl bg-base-300 border border-gray-800 shadow-xl gap-4 hover:border-pink-500/30 transition-all duration-300"
            >
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <img
                  alt={`${firstName} ${lastName}`}
                  className="w-16 h-16 rounded-full border border-pink-500/50 object-cover shadow-md"
                  src={photoURL}
                />
                <div className="text-left">
                  <h2 className="font-bold text-xl text-white">
                    {firstName} {lastName}
                  </h2>
                  {age && gender && (
                    <p className="text-sm text-gray-400 font-semibold mb-1">
                      {age} • {gender}
                    </p>
                  )}
                  <p className="text-sm text-gray-350 line-clamp-2 max-w-sm">
                    {about}
                  </p>
                </div>
              </div>
              <div className="flex gap-2 w-full sm:w-auto justify-end">
                <button
                  className="btn btn-sm btn-ghost text-red-400 hover:bg-red-950/30 rounded-xl"
                  onClick={() => reviewRequest("rejected", request._id)}
                >
                  Reject
                </button>
                <button
                  className="btn btn-sm btn-primary rounded-xl px-4 shadow-lg shadow-primary/20"
                  onClick={() => reviewRequest("accepted", request._id)}
                >
                  Accept
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Requests;
