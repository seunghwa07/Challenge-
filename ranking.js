// Compatibility module: ranking was removed from this build.
// Keeps the updated server bootable without restoring ranking functionality.
module.exports = {
  CHALLENGE: [],
  total: () => 0,
  rankPts: () => 0,
  recordGame: () => {},
  record: () => {},
  top: () => []
};
