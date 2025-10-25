import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import img from "../../assets/ri_calendar-line (1).png";

const getPriorityColor = (priority) => {
  switch (priority.toLowerCase()) {
    case "critical":
    case "high":
      return "text-red-600";
    case "medium":
      return "text-yellow-600";
    case "low":
      return "text-green-500";
    default:
      return "text-gray-600";
  }
};

const getStatusColor = (status) => {
  switch (status.toLowerCase()) {
    case "open":
      return "bg-green-100 text-green-700 border border-green-700";
    case "in progress":
      return "bg-yellow-100 text-yellow-700 border border-yellow-700";
    case "resolved":
      return "bg-blue-100 text-blue-700 border border-blue-700";
    default:
      return "bg-gray-100 text-gray-600 border border-gray-600";
  }
};

const CustomerTickets = ({ setInProgressCount, setResolvedCount }) => {
  const [tickets, setTickets] = useState([]);
  const [inProgress, setInProgress] = useState([]);
  const [resolved, setResolved] = useState([]);

  useEffect(() => {
    fetch("./Ticket.json")
      .then((response) => response.json())
      .then((data) => setTickets(data))
      .catch((error) => console.error("Error fetching tickets:", error));
  }, []);

  useEffect(() => {
    setInProgressCount(inProgress.length);
    setResolvedCount(resolved.length);
  }, [inProgress, resolved, setInProgressCount, setResolvedCount]);

  const handleStart = (ticket) => {
    if (!inProgress.find((t) => t.id == ticket.id)) {
      setInProgress((prev) => [...prev, ticket]);
      toast.success("In Progress", { position: "top-right" });
    }
  };

  const handleComplete = (ticket) => {
    setResolved((prev) => [...prev, ticket]);
    setInProgress((prev) => prev.filter((t) => t.id !== ticket.id));
    setTickets((prev) => prev.filter((t) => t.id !== ticket.id));
    toast.success("In Progress", { position: "top-right" });
  };

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-12 gap-6 bg-gray-100 px-10">
      <div className="col-span-8">
        <h2 className="text-2xl font-bold mb-6">Customer Tickets</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {tickets.map((ticket) => (
            <div
              key={ticket.id}
              onClick={() => handleStart(ticket)}
              className="bg-white shadow-md p-5 flex flex-col justify-between cursor-pointer hover:shadow-lg transition"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-semibold">{ticket.title}</h3>
                <div className="flex justify-between gap-2">
                  <span
                    className={`flex items-center gap-2 px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(
                      ticket.status
                    )}`}
                  >
                    <span className="w-5 h-5 rounded-full bg-current"></span>
                    {ticket.status}
                  </span>
                </div>
              </div>

              <p className="text-gray-600 text-sm mb-4">{ticket.description}</p>

              <div className="flex items-center justify-between text-sm">
                <span className="text-xs text-gray-500">#{ticket.number}</span>
                <span
                  className={`text-xs font-semibold px-2 py-1 ${getPriorityColor(
                    ticket.priority
                  )}`}
                >
                  {ticket.priority} PRIORITY
                </span>
                <div className="flex items-center gap-2 ml-auto">
                  <span className="text-gray-500">{ticket.customer}</span>
                  <div className="flex md:flex">
                    <img src={img} alt="" />
                    <span className="text-gray-500">
                      {new Date(ticket.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="col-span-4">
        <div className="p-5">
          <h3 className="font-semibold text-lg mb-4">Task Status</h3>

          {inProgress.length > 0 ? (
            inProgress.map((ticket) => (
              <div key={ticket.id} className="bg-white rounded-lg p-4 mb-3">
                <p className="font-medium text-sm mb-2">{ticket.title}</p>
                <button
                  onClick={() => handleComplete(ticket)}
                  className="w-full bg-[#02A53B] text-white py-2 rounded-md text-sm hover:bg-green-700 transition"
                >
                  Complete
                </button>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-sm">
              Select a ticket to add to Task Status
            </p>
          )}
          <h4 className="font-semibold text-md mt-6 mb-2 text-lg">
            Resolved Task
          </h4>
          {resolved.length > 0 ? (
            resolved.map((ticket) => (
              <div
                key={ticket.id}
                className="bg-[#E0E7FF] p-3 rounded-md text-sm mb-2"
              >
                {ticket.title}
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-sm">No resolved tasks yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CustomerTickets;
