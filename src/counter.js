//counter behaviour
const logger =require('./logger');
let count =0; //integer count in memory
//read count
function read() {
  logger.info(`[COUNTER] read ${count}`);
  return count;
}
//increase count by one
function increase() {
  count += 1;
  logger.info(`[COUNTER] increase ${count}`);
  return count;
}
//Zero/reset count
function reset() {
  count = 0;
  logger.info(`[COUNTER] zeroed ${count}`);
  return count;
}

module.exports={read, increase, reset};