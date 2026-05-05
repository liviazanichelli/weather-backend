Weather Backend App

 Description
This is a backend weather application that allows users to fetch and store real-time weather data based on location.

Features
- Fetch weather data from external API
- Store data in MongoDB
- CRUD operations (Create, Read, Update, Delete)
- Export stored data in JSON format

 Tech Stack
- Node.js
- Express
- MongoDB (Mongoose)
- OpenWeather API

 How to Run

1. Clone the repository
2. Install dependencies:
   npm install

3. Create a .env file with:
   MONGO_URI=your_mongo_connection
   WEATHER_API_KEY=your_api_key

4. Run the server:
   npm start

 API Endpoints

POST /weather  
GET /weather  
PUT /weather/:id  
DELETE /weather/:id  
GET /weather/export# weather-backend