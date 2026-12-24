

// א1

const months = ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"];
const days = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];

function formatHebrewDate(date) {
  return `${days[date.getDay()]}, ${date.getDate()} ב${months[date.getMonth()]} ${date.getFullYear()}`;
}

function addDays(date, count) {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + count);
  return copy;
}

function isWeekend(date) {
  const day = date.getDay();
  return day === 5 || day === 6;
}
const today = new Date();
const in30Days = addDays(today, 30);
console.log(formatHebrewDate(today));
console.log(formatHebrewDate(in30Days), isWeekend(in30Days));
console.log(formatHebrewDate(today));






// א2
const list = ["חלב", "לחם", "ביצים"];

list.push("גבינה");
list.unshift("מים");
console.log(list.join(", "));

const lastItem = list.pop();
const firstItem = list.shift();
console.log(firstItem, lastItem, list);

const breadIndex = list.indexOf("לחם");
if (breadIndex !== -1) {
  list.splice(breadIndex, 1);
}
const eggsIndex = list.indexOf("ביצים");
if (eggsIndex !== -1) {
  list.splice(eggsIndex + 1, 0, "שוקולד");
}
console.log(list);

const sortedList = list.toSorted();
const reversedList = list.toReversed();
const copy = [...list];
copy.push("תפוז");
console.log(sortedList, reversedList);
console.log(list.length, copy.length);

const replacedFirst = list.with(0, "קפה");
console.log(list, replacedFirst);

function addItem(items, item) {
  return [...items, item];
}
let shopping = [...list];
shopping = addItem(shopping, "חלב");
shopping = addItem(shopping, "חלב");
console.log(shopping);
