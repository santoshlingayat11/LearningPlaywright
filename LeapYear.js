function isLeapYear(year) {
    if (year % 4 === 0) {
        if (year % 100 === 0) {
            if (year % 400 === 0) {
                return "Yes, it is a leap year.";
            } else {
                return "No, it is not a leap year.";
            }
        } else {
            return "Yes, it is a leap year.";
        }
    } else {
        return "No, it is not a leap year.";
    }
}
let year = 2032;
console.log("Year:", year);
console.log(isLeapYear(year));
