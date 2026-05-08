const express = require('express');
const router = express.Router();
const mockData = require('../data/mockData.json');

router.get('/:devId', (req, res) => {
  const { devId } = req.params;
  const devPRs = mockData.pullRequests.filter(pr => pr.devId === devId);
  
  // Example Calculation: PR Throughput [cite: 22]
  const prThroughput = devPRs.length;

  res.json({
    devId,
    metrics: {
      prThroughput,
      // Lead Time logic would go here: average(mergedAt - openedAt) [cite: 22]
      leadTime: "1.5 days", 
      cycleTime: "2.1 days",
      bugRate: "2%",
      deploymentFrequency: 8
    }
  });
});

module.exports = router;