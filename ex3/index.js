const moment = require('moment');

// Display current date
console.log(`Current date: ${moment().format('MMMM Do YYYY, h:mm:ss a')}`);

// Compute years since November 26, 1976
const birthDate = moment('1976-11-26');
const yearsSince = moment().diff(birthDate, 'years');
console.log(`Years since November 26, 1976: ${yearsSince} years`);