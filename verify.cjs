const fs = require('node:fs');
const assert = require('node:assert/strict');
assert.equal(fs.readFileSync('Yawar_Resume.pdf').subarray(0,5).toString(), '%PDF-');
const profile = fs.readFileSync('README.md','utf8');
for (const link of ['yawar.is-a.dev/Yawar_Resume.pdf','Under development','gpca-weather-station.onrender.com']) assert(profile.includes(link));
assert(!profile.includes('clinic-directory.onrender.com'));
