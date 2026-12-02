# Postman collection

Import `Travel Social Platform.postman_collection.json` into Postman. Set the collection variable `baseUrl` to the running app URL (default: `http://localhost:8080`).

The **Orders** folder covers the Spring Boot API:

- `POST /api/orders` creates an order, checks the `201` response and `RECEIVED` status, and saves the returned ID as `orderId`.
- `GET /api/orders/{{orderId}}` checks that the created order can be retrieved. Run it after **Create order** against the same app instance.
- **Reject invalid dates** checks that an end date before the start date returns `400`.
- **Return 404 for unknown order** checks lookup behavior for an unrecognized UUID.
- The **Health** folder checks `GET /actuator/health`.

Orders are held in memory by the app, so the create and lookup requests must run against the same running instance. Use the Postman Collection Runner to run the folder in order.
