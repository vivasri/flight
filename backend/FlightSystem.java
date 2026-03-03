package backend;

import backend.models.Flight;
import com.sun.net.httpserver.HttpServer;
import com.sun.net.httpserver.HttpHandler;
import com.sun.net.httpserver.HttpExchange;

import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

public class FlightSystem {
        private List<Flight> flights;

        public FlightSystem() {
                flights = new ArrayList<>();
                initializeData();
        }

        private void initializeData() {
                // European & Global Hubs
                flights.add(new Flight("FL001", "New Delhi", "Paris", "10:00 AM", 65000.0,
                                "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
                                "France", "Eiffel Tower"));
                flights.add(new Flight("FL002", "New Delhi", "London", "02:00 PM", 72000.0,
                                "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80",
                                "UK",
                                "Big Ben"));
                flights.add(new Flight("FL003", "New Delhi", "Tokyo", "11:30 PM", 55000.0,
                                "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80",
                                "Japan",
                                "Skytree"));
                flights.add(new Flight("FL004", "New Delhi", "Dubai", "08:00 AM", 28000.0,
                                "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
                                "UAE",
                                "Burj Khalifa"));

                // Southeast Asia
                flights.add(new Flight("FL005", "New Delhi", "Bangkok", "09:00 AM", 18000.0,
                                "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=1200&q=80",
                                "Thailand", "Wat Arun"));
                flights.add(new Flight("FL006", "New Delhi", "Hanoi", "11:00 AM", 22000.0,
                                "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=1200&q=80",
                                "Vietnam", "Ha Long Bay"));
                flights.add(new Flight("FL007", "New Delhi", "Kuala Lumpur", "01:00 PM", 15000.0,
                                "https://images.unsplash.com/photo-1596422846543-b5c64881fe53?auto=format&fit=crop&w=1200&q=80",
                                "Malaysia", "Petronas Towers"));
                flights.add(new Flight("FL008", "New Delhi", "Bali", "03:30 PM", 32000.0,
                                "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
                                "Indonesia", "Uluwatu Temple"));

                // South Asia & Scenic
                flights.add(new Flight("FL009", "New Delhi", "Colombo", "10:30 AM", 25000.0,
                                "https://images.unsplash.com/photo-1563298723-dcfebaa392e3?auto=format&fit=crop&w=1200&q=80",
                                "Sri Lanka", "Sigiriya Rock"));
                flights.add(new Flight("FL010", "New Delhi", "Kathmandu", "08:30 AM", 12000.0,
                                "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
                                "Nepal", "Mount Everest"));
                flights.add(new Flight("FL011", "New Delhi", "Paro", "07:00 AM", 28000.0,
                                "https://images.unsplash.com/photo-1574227310059-867ade4cd918?auto=format&fit=crop&w=1200&q=80",
                                "Bhutan", "Tiger's Nest"));

                // Global Hubs - New Destinations
                flights.add(new Flight("FL012", "New Delhi", "Singapore", "05:00 PM", 35000.0,
                                "https://images.unsplash.com/photo-1525625293386-3fb0ad7c1fe2?auto=format&fit=crop&w=1200&q=80",
                                "Singapore", "Marina Bay Sands"));
                flights.add(new Flight("FL013", "New Delhi", "Sydney", "08:00 PM", 85000.0,
                                "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1200&q=80",
                                "Australia", "Opera House"));
                flights.add(new Flight("FL014", "New Delhi", "New York", "01:30 AM", 95000.0,
                                "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1200&q=80",
                                "USA", "Statue of Liberty"));
                flights.add(new Flight("FL015", "New Delhi", "Coimbatore", "06:00 AM", 5000.0,
                                "https://images.unsplash.com/photo-1620127252536-03bdfcf6d531?auto=format&fit=crop&w=1200&q=80",
                                "India", "Marudhamalai Temple"));
        }

        public void startServer() throws IOException {
                HttpServer server = HttpServer.create(new InetSocketAddress(8080), 0);

                server.createContext("/api/flights", new HttpHandler() {
                        @Override
                        public void handle(HttpExchange exchange) throws IOException {
                                addCorsHeaders(exchange);
                                if ("OPTIONS".equals(exchange.getRequestMethod())) {
                                        exchange.sendResponseHeaders(204, -1);
                                        return;
                                }

                                String json = "[" + flights.stream()
                                                .map(f -> String.format(
                                                                "{\"id\":\"%s\",\"name\":\"%s\",\"country\":\"%s\",\"img\":\"%s\",\"price\":%f,\"tower\":\"%s\"}",
                                                                f.getId(), f.getDestination(), f.getCountry(),
                                                                f.getImageUrl(),
                                                                f.getPrice(), f.getTower()))
                                                .collect(Collectors.joining(",")) + "]";

                                byte[] response = json.getBytes();
                                exchange.getResponseHeaders().set("Content-Type", "application/json");
                                exchange.sendResponseHeaders(200, response.length);
                                OutputStream os = exchange.getResponseBody();
                                os.write(response);
                                os.close();
                        }
                });

                server.setExecutor(null);
                server.start();
                System.out.println("Java Backend API running at http://localhost:8080");
                System.out.println("Initialized with " + flights.size() + " destinations.");
        }

        private void addCorsHeaders(HttpExchange exchange) {
                exchange.getResponseHeaders().add("Access-Control-Allow-Origin", "*");
                exchange.getResponseHeaders().add("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
                exchange.getResponseHeaders().add("Access-Control-Allow-Headers", "Content-Type");
        }

        // Utility methods getCountry and getTower are no longer needed as data is
        // stored in Flight object

        public static void main(String[] args) {
                try {
                        FlightSystem system = new FlightSystem();
                        system.startServer();
                } catch (IOException e) {
                        e.printStackTrace();
                }
        }
}
