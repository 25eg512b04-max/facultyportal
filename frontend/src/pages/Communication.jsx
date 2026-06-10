import { useState } from "react";

function Communication() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      from: "Rahul Sharma",
      message: "Sir, I didn’t understand recursion.",
      type: "doubt",
      status: "pending",
    },
    {
      id: 2,
      from: "Priya Verma",
      message: "Will there be revision class?",
      type: "discussion",
      status: "approved",
    },
  ]);

  const addReply = (id) => {
    const reply = prompt("Enter reply:");
    if (!reply) return;

    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === id ? { ...msg, reply } : msg
      )
    );
  };

  const approveMessage = (id) => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === id
          ? { ...msg, status: "approved" }
          : msg
      )
    );
  };

  const deleteMessage = (id) => {
    setMessages((prev) =>
      prev.filter((msg) => msg.id !== id)
    );
  };

  return (
    <div>
      <h1>Communication Center</h1>

      {/* Announcement Box */}
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "15px",
        }}
      >
        <h3>Send Announcement</h3>

        <textarea
          rows="5"
          placeholder="Enter announcement..."
          style={{
            width: "100%",
            marginTop: "10px",
            padding: "10px",
          }}
        />

        <button
          style={{
            marginTop: "15px",
            background: "#C8102E",
            color: "white",
            border: "none",
            padding: "10px 15px",
            borderRadius: "8px",
          }}
        >
          Send
        </button>
      </div>

      {/* Messages Section */}
      <div
        style={{
          marginTop: "25px",
          background: "white",
          padding: "20px",
          borderRadius: "15px",
        }}
      >
        <h3>Student Messages</h3>

        {messages.map((msg) => (
          <div
            key={msg.id}
            style={{
              border: "1px solid #eee",
              padding: "12px",
              borderRadius: "10px",
              marginTop: "10px",
            }}
          >
            <p>
              <b>From:</b> {msg.from}
            </p>

            <p>{msg.message}</p>

            {/* Reply */}
            {msg.reply && (
              <p
                style={{
                  marginTop: "10px",
                  padding: "8px",
                  background: "#F3F4F6",
                  borderRadius: "8px",
                }}
              >
                <b>Reply:</b> {msg.reply}
              </p>
            )}

            <p>
              <b>Type:</b>{" "}
              <span
                style={{
                  color:
                    msg.type === "doubt"
                      ? "#DC2626"
                      : "#2563EB",
                  fontWeight: "bold",
                }}
              >
                {msg.type}
              </span>
            </p>

            {/* Status */}
            <p>
              <b>Status:</b>{" "}
              <span
                style={{
                  padding: "4px 10px",
                  borderRadius: "12px",
                  color: "white",
                  background:
                    msg.status === "approved"
                      ? "#16A34A"
                      : "#F59E0B",
                }}
              >
                {msg.status}
              </span>
            </p>

            {/* Actions */}
            <div style={{ marginTop: "10px" }}>
              <button
                onClick={() => addReply(msg.id)}
                style={{
                  background: "#16A34A",
                  color: "white",
                  border: "none",
                  padding: "6px 10px",
                  borderRadius: "6px",
                  marginRight: "5px",
                }}
              >
                Reply
              </button>

              <button
                onClick={() => approveMessage(msg.id)}
                style={{
                  background: "#F59E0B",
                  color: "white",
                  border: "none",
                  padding: "6px 10px",
                  borderRadius: "6px",
                  marginRight: "5px",
                }}
              >
                Approve
              </button>

              <button
                onClick={() => deleteMessage(msg.id)}
                style={{
                  background: "#DC2626",
                  color: "white",
                  border: "none",
                  padding: "6px 10px",
                  borderRadius: "6px",
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Communication;