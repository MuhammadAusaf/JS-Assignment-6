// CHAPTER-31-34   (MATH METHODS):

// QUESTIONS START;


// Q-1) Write a program that displays current date and time in your browser?

// var date = Date();

// document.write(date);


// Q-2)  Write a program that alerts the current month in words?
    //   For example: December.
  
// var monthNames = ["January", "February", "March", "April", "May", "June", "July" ,"August", "September", "October", "November" , "December"];

// var d = new Date();

// document.write("<h3>" + "Current month:" + " "+ monthNames[d.getMonth()]+ "</h3>");


// Q-3) write a program that alerts the first 3 letters of the current day, for example if today is sunday then alert will show sun?

// var today = new Date();

// var options = { weekday: 'long' };

// var dayName = today.toLocaleDateString('en-US', options);

// var shortDay = dayName.slice(0, 3).toLowerCase();

// alert(shortDay);


// Q-4) Write a program that displays a message "it's fun day" if its saturday or sunday today?

// const today = new Date();

// const day = today.getDay();

// if (day === 0 || day === 6) {
//     alert("It's fun day");
// } else {
//     alert("It's work day");
//     }


// Q-5) Write a program that shows the message "First fifteen days of the month" if the date is less than 16th of the month else shows "Last days of the month"?

// var today = new Date();

// var dayOfMonth = today.getDate();

// if (dayOfMonth < 16) {
//     console.log("First fifteen days of the month");
// } else {
//     console.log("Last days of the month");
// }

// Q-6) Write a program that determines the minutes since midnight, Jan. 1, 1970 and assigns it to a variable that hasn't been declared beforehand. Use any variable you like to represent the Date object?

// var myDate = new Date();

// var millis = myDate.getTime();

// minutesSinceEpoch = Math.floor(millis / (1000 * 60));

// console.log("Minutes since midnight, Jan. 1, 1970:", minutesSinceEpoch);

// Q-7) Write a program that tests whether it's before noon and alert "Its AM" else "its PM"?

// var now = new Date();

// var hours = now.getHours();

// if (hours < 12) {
//     alert("It's AM");
// } else {
//     alert("It's PM");
// }

// Q-8) write a program that creates a Date object for the last dey of the last month of 2020 and assigns it to variable named laterDate?

// var laterDate = new Date(2020, 11, 31);

// console.log("Later Date:", laterDate);

// Q-9) Create a date object of the starting date of this Ramadan and alert the number of days past since 1st Ramadan?
    //  Note: 1st Ramadan was on June 18, 2015

//     var ramadanStart = new Date(2020, 3, 25);  // Months are 0-based (3 = April)

// var today = new Date();

// var diff = today.getTime() - ramadanStart.getTime();

// var daysPassed = Math.floor(diff / (1000 * 60 * 60 * 24));

// alert(daysPassed + " days have passed since 1st Ramadan, 2020");

// Q-10) Write a program that displays in your browser the seconds that elapsed between the reference date and the beginning of 2015?

// var start2015 = new Date(2015, 12, 5);

// var referenceDate = new Date();

// var diff = referenceDate.getTime() - start2015.getTime();

// var secondsElapsed = Math.floor(diff / 1000);

// document.write("Seconds had passed since beginning of 2015 till now: " + secondsElapsed);


// Q-11) Create a Date object for the current date and time.
    //   Extract the hours, reset the date object an hour ahead and finally display the date object in your browser?

// var now = new Date();

// var currentdate = Date();
// document.write("Current date: " + currentdate + "<br>");

// now.setHours(currentdate + 1);

// document.write("1 hour ago, it was  " + now);

// Q-12) Write a program that creates a date object and show the date in an alert box that is reset to 100 years back?

// var now = new Date();

// var currentdate = Date();

// // alert(currentdate);

// now.setFullYear(now.getFullYear() - 100);

// alert("current date: "+ currentdate + "100 years back, it was " + now);


// Q-13) Write a program to ask the user about his age. Calculate and show his birth year in your browser?

// var age = +prompt("Enter your age:");

// var currentYear = new Date().getFullYear();

// var birthYear = currentYear - age;

// document.write("Your birth year is: " + birthYear);


// QUESTION END: