const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// path to the JSON file that acts as our db
const DATA_DIR = path.join(__dirname, 'data');
const DB = path.join(DATA_DIR, 'flags.json');

if (!fs.existsSync(DATA_DIR)){
  fs.mkdirSync(DATA_DIR);
}

// default flag just in case
const defaultDB = {
  "feature-flag-1": {
    "variations": {
      "true_var": true, "false_var": false
    },
    "targeting": [],
    "defaultRule": {
      "variation": "false_var"
    }
  }
};

// load flags from JSON file or use default flags
function loadDB() {
  try {
    if (fs.existsSync(DB)) {
      const data = fs.readFileSync(DB);
      console.log("Loaded flags from DB file.");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Error reading DB file:", err);
  }
  console.log("Using default flags DB.");
  return JSON.parse(JSON.stringify(defaultDB));
}

let flagsDB = loadDB();

// save the current flags to the JSON file
function saveDB() {
  try {
    fs.writeFileSync(DB, JSON.stringify(flagsDB, null, 2));
    console.log("Saved flags to DB file.");
  } catch (err) {
    console.error("Error writing DB file:", err);
  }
}

// go feature flag engine fetches flag configuration from here
app.get('/api/external/flags-config', (req, res) => {
  console.log("Go Feature Flag Engine just got the config!");
  res.json(flagsDB);
});

// flag-management app gets the flag status from here
app.get('/api/flags', (req, res) => {
  const isEnabled = flagsDB["feature-flag-1"].defaultRule.variation === "true_var";
  res.json({ "feature-flag-1": isEnabled });
});

// flag-management app posts new flag status here
app.post('/api/flags', (req, res) => {
  const newState = req.body.state;
  console.log(`Flag-manager changed flag to: ${newState}`);

  flagsDB["feature-flag-1"].defaultRule.variation = newState ? "true_var" : "false_var";
  saveDB();
  res.json({ success: true, newState });
});

app.listen(8080, () => console.log("Backend server running on port 8080"));