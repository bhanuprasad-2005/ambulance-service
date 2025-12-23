const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

 //app.get("/", (req, res) => {
  //res.send("🚑 Ambulance Server Running");
// });

app.post("/emergency", (req, res) => {
  const { latitude, longitude } = req.body;

  console.log("Emergency Request Received");
  console.log("Location:", latitude, longitude);

  res.json({
    message: "Ambulance dispatched",
    hospital: "Nearest Hospital Notified"
  });
});

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});