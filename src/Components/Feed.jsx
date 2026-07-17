import axios from "axios";
import React, { useEffect } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addFeed } from "../utils/feedSlice";
import UserCard from "./UserCard";

const Feed = () => {
  const dispatch = useDispatch();
  const feed = useSelector((store) => store.feed);

  const getFeed = async () => {
    if (feed) return;
    try {
      const feedRes = await axios.get(BASE_URL + "/user/feed", {
        withCredentials: true,
      });
      dispatch(addFeed(feedRes.data));
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getFeed();
  }, []);

  if (!feed) return null;

  if (feed.length <= 0)
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
        <div className="card bg-base-300 w-full max-w-md shadow-2xl p-8 border border-gray-800 text-center animate-fade-in">
          <div className="text-6xl mb-4">✨</div>
          <h2 className="text-2xl font-bold text-white mb-2">That's everyone!</h2>
          <p className="text-gray-400">
            No more developer profiles available. Try checking back later or refine your profile to match more developers.
          </p>
        </div>
      </div>
    );

  return (
    <div className="flex justify-center items-center my-10 min-h-[60vh] px-4">
      <UserCard user={feed[0]} />
    </div>
  );
};

export default Feed;
