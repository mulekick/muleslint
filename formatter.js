// returns the error count on the sample file
export default results => results.reduce((r, x) => r + x.errorCount, 0);