const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());

// Mock Data representing the workbook source tables [cite: 26]
const mockData = {
  dev_01: {
    metrics: {
      leadTime: "3.2",
      cycleTime: "1.5",
      bugRate: "0.04",
      deploymentFrequency: "14",
      prThroughput: "18"
    }
  }
};

app.get('/api/metrics/:devId', (req, res) => {
  const data = mockData[req.params.devId];
  if (data) {
    res.json(data);
  } else {
    res.status(404).json({ error: "Developer not found" });
  }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));