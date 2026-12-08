function toMillis(seconds) {
  if (seconds < 0) return 0;
  return Math.round(seconds * 1000);
}

function toSeconds(milliseconds) {
  return milliseconds / 1000;
}

module.exports = { toMillis, toSeconds };
