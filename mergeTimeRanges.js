const mergeTimeRanges = (ranges, threshold) => {
  if (!ranges || ranges.length === 0) {
    return [];
  }

  const sortedRanges = ranges.slice().sort((a, b) => a[0] - b[0]);

  const merged = [sortedRanges[0]];

  for (let i = 1; i < sortedRanges.length; i++) {
    const current = sortedRanges[i];
    const last = merged[merged.length - 1];

    const [lastStart, lastEnd] = last;
    const [currentStart, currentEnd] = current;

    if (currentStart <= lastEnd + threshold) {
      last[1] = Math.max(lastEnd, currentEnd);
    } else {
      merged.push(current);
    }
  }

  return merged;
};

module.exports = {
  mergeTimeRanges,
};
