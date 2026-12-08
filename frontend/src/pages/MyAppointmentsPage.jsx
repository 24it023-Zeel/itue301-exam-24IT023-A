import AppointmentCard from "../components/AppointmentCard";

function MyAppointmentsPage() {
  const appointments = [
    {
      appointmentNo: "MS1001",
      doctorName: "Dr. Sharma",
      date: "2026-12-10",
      timeSlot: "10:00",
      visitType: "video",
      status: "booked",
      fee: 400,
    },
    {
      appointmentNo: "MS1002",
      doctorName: "Dr. Patel",
      date: "2026-12-11",
      timeSlot: "11:30",
      visitType: "in-person",
      status: "completed",
      fee: 600,
    },
  ];

  const handleCancel = (appointmentNo) => {
    alert(`Cancel Appointment: ${appointmentNo}`);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Appointments</h2>

      {appointments.map((appointment) => (
        <AppointmentCard
          key={appointment.appointmentNo}
          {...appointment}
          onCancel={handleCancel}
        />
      ))}
    </div>
  );
}

export default MyAppointmentsPage;