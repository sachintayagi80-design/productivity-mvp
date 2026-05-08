export const getMetricStory = (metrics) => {
  if (parseFloat(metrics.leadTime) > 3) {
    return "Your Lead Time is high. This often means PRs are sitting in review for too long.";
  }
  if (parseInt(metrics.deploymentFrequency) < 5) {
    return "Low deployment frequency suggests large, risky releases. Try breaking tasks down.";
  }
  return "You have a healthy delivery flow! Keep maintaining small PR sizes.";
};