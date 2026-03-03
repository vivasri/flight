package backend.models;

public class Flight {
    private String id;
    private String origin;
    private String destination;
    private String departureTime;
    private double price;
    private String imageUrl;
    private String country;
    private String tower;

    public Flight(String id, String origin, String destination, String departureTime, double price, String imageUrl,
            String country, String tower) {
        this.id = id;
        this.origin = origin;
        this.destination = destination;
        this.departureTime = departureTime;
        this.price = price;
        this.imageUrl = imageUrl;
        this.country = country;
        this.tower = tower;
    }

    // Getters and setters
    public String getId() {
        return id;
    }

    public String getOrigin() {
        return origin;
    }

    public String getDestination() {
        return destination;
    }

    public String getDepartureTime() {
        return departureTime;
    }

    public double getPrice() {
        return price;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public String getCountry() {
        return country;
    }

    public String getTower() {
        return tower;
    }
}
