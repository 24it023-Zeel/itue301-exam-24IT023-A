import { useState } from "react";

const doctors = [
  { id: 1, name: "Dr. Sharma", consultationFee: 500 },
  { id: 2, name: "Dr. Mehta", consultationFee: 700 },
  { id: 3, name: "Dr. Patel", consultationFee: 600 },
];

const timeSlots = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
];

function BookAppointmentPage() {
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [visitType, setVisitType] = useState("in-person");

  const selectedDoctor = doctors.find(
    (d) => d.id === Number(doctorId)
  );

  const payableFee = selectedDoctor
    ? visitType === "video"
      ? Math.round(selectedDoctor.consultationFee * 0.8)
      : selectedDoctor.consultationFee
    : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Appointment booking will be connected in Task 2.");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Book Appointment</h2>

      <form onSubmit={handleSubmit}>
        <select
          value={doctorId}
          onChange={(e) => setDoctorId(e.target.value)}
        >
          <option value="">Select Doctor</option>

          {doctors.map((doctor) => (
            <option key={doctor.id} value={doctor.id}>
              {doctor.name}
            </option>
          ))}
        </select>

        <br /><br />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <br /><br />

        <select
          value={timeSlot}
          onChange={(e) => setTimeSlot(e.target.value)}
        >
          <option value="">Select Time Slot</option>

          {timeSlots.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>

        <br /><br />

        <select
          value={visitType}
          onChange={(e) => setVisitType(e.target.value)}
        >
          <option value="in-person">In Person</option>
          <option value="video">Video</option>
        </select>

        <br /><br />

        <h3>Payable Fee: ₹{payableFee}</h3>

        <button type="submit">
          Book Appointment
        </button>
      </form>
    </div>
  );
}

export default BookAppointmentPage;