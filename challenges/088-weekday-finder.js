/*
Weekday Finder
Given a string date in the format YYYY-MM-DD, return the day of the week.

Valid return days are:

"Sunday"
"Monday"
"Tuesday"
"Wednesday"
"Thursday"
"Friday"
"Saturday"
Be sure to ignore time zones.

Tests:
Passed:1. getWeekday("2025-11-06") should return Thursday.
Passed:2. getWeekday("1999-12-31") should return Friday.
Passed:3. getWeekday("1111-11-11") should return Saturday.
Passed:4. getWeekday("2112-12-21") should return Wednesday.
Passed:5. getWeekday("2345-10-01") should return Monday.
*/

function getWeekday(dateString) {
  const DAYS_OF_WEEK = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
  ]
  return DAYS_OF_WEEK[(new Date(dateString)).getUTCDay()]
}
