package backend.models;

public class Booking {
    private String bookingId;
    private String flightId;
    private String passengerName;
    private String seatNumber;
    private boolean isConfirmed;

    public Booking(String bookingId, String flightId, String passengerName, String seatNumber) {
        this.bookingId = bookingId;
        this.flightId = flightId;
        this.passengerName = passengerName;
        this.seatNumber = seatNumber;
        this.isConfirmed = false;
    }

    // Getters and setters
    public String getBookingId() { return bookingId; }
    public String getFlightId() { return flightId; }
    public String getPassengerName() { return passengerName; }
    public String getSeatNumber() { return seatNumber; }
    public boolean isConfirmed() { return isConfirmed; }
    public void setConfirmed(boolean confirmed) { isConfirmed = confirmed; }
}
