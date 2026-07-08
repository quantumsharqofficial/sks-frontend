import React, { useEffect, useState } from "react";

import Axios from "../../utils/Axios";
import { toast } from "react-hot-toast";

const AllChats = () => {
  const [chats, setChats] = useState([]);
  const [reply, setReply] = useState("");

  const getChats = async () => {
    try {
      const response = await Axios.get("/senior-chat/get-chats");
      setChats(response.data.message);
      console.log(response.data.message);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getChats();
  }, []);

  async function handleSend(id) {
    try {
      const response = await Axios.patch(
        `/senior-chat/update-junior-message/${id}`,
        {
          juniorReplyMessage: reply,
        }
      );
      getChats();
      toast.success("Reply sent successfully");
    } catch (error) {
      toast.error("Something went wrong");
      console.log(error);
    }
  }
  return (
    <div className="p-4">
      <div className="mt-4 space-y-4">
        {chats.every((chat) => chat.juniorReplyMessage !== "") ? (
          <div className="text-center text-gray-500 text-lg">
            No chats available at the moment
          </div>
        ) : (
          chats.map(
            (chat, i) =>
              chat.juniorReplyMessage === "" && (
                <div key={i} className="bg-white p-4 rounded-lg shadow-md">
                  <div className="text-lg">
                    <p>
                      Patient Id: <strong>{chat.patientId}</strong>
                    </p>
                    <p>
                      Patient Name:{" "}
                      <strong className="capitalize">{chat.patientName}</strong>
                    </p>
                  </div>
                  <div className="mt-4 text-lg">
                    <h1>Consultant Physiotherapist's Message</h1>
                    <p className="bg-gray-100 p-2 rounded-lg font-semibold">
                      {chat.seniorChat}
                    </p>
                  </div>
                  <div className="mt-4 text-lg">
                    <label>Reply</label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Send message"
                        onChange={(e) => {
                          setReply(e.target.value);
                        }}
                        className="my-2 border border-gray-300 outline-none p-2 rounded-lg w-full pr-20"
                      />
                      <button
                        onClick={() => handleSend(chat._id)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700"
                      >
                        Send
                      </button>
                    </div>
                  </div>
                </div>
              )
          )
        )}
      </div>
    </div>
  );
};

export default AllChats;
