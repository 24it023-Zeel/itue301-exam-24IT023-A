const statusColors = {
  booked: "#2196f3",
  "checked-in": "#009688",
  "in-consultation": "#ff9800",
  completed: "#4caf50",
  cancelled: "#757575",
};

function AppointmentCard({
  appointmentNo,
  doctorName,
  date,
  timeSlot,
  visitType,
  status,
  fee,
  onCancel,
}) {
  const formattedDate = new Date(date).toLocaleDateString("en-GB");

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "15px",
        marginBottom: "15px",
      }}
    >
      <h3>{appointmentNo}</h3>

      <p>
        <b>Doctor:</b> {doctorName}
      </p>

      <p>
        <b>Date:</b> {formattedDate}
      </p>

      <p>
        <b>Time:</b> {timeSlot}
      </p>

      <p>
        <b>Fee:</b> ₹{fee}
      </p>

      {visitType === "video" && (
        <span
          style={{
            background: "#673ab7",
            color: "white",
            padding: "4px 10px",
            borderRadius: "20px",
            marginRight: "10px",
          }}
        >
          VIDEO
        </span>
      )}

      <span
        style={{
          background: statusColors[status],
          color: "white",
          padding: "4px 10px",
          borderRadius: "20px",
        }}
      >
        {status}
      </span>

      <br />
      <br />

      {status === "booked" && (
        <button onClick={() => onCancel(appointmentNo)}>
          Cancel Appointment
        </button>
      )}
    </div>
  );
}

export default AppointmentCard;