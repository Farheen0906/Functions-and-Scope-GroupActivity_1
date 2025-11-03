/*
1. Task 1: Write a function to generate an attendee badge given a name and a
role (e.g., "speaker," "attendee").
○ Example Output: "Name: Alice, Role: Speaker"
*/

function generateBadge(name, role) {
    return `Name : ${name} , Role: ${role}`;
}
console.log(generateBadge("Alice", "Speaker"));
console.log(generateBadge("Bob", "Attendee"));

/*
2. Task 2: Write a function to calculate the total cost of the event given the
number of attendees and the cost per attendee. If the number of attendees
exceeds 100, apply a 10% discount to the total cost.
○ Example Input: calculateCost(120, 25)
○ Example Output: 2700
*/

function calculateCost(numberOfAttendees, costPerAttendee) {
    let eventCost = (numberOfAttendees * costPerAttendee);
    if (numberOfAttendees >= 100) {
        let discount = eventCost * 0.1;
        let amountAfterDiscount = eventCost - discount;
        return amountAfterDiscount;

    } else

        return eventCost;
}
console.log(calculateCost(120, 25));
console.log(calculateCost(20, 30));



/*
3. Task 3: Write a function to validate email addresses for attendee
registrations. The function should return true if the email contains "@" and
".", and false otherwise.
*/

function validateEmail(email){
    if(email.includes("@") && email.includes("."))
        return true;
    else
    return false;
}
console.log(validateEmail("farhashaik@gmail.com"));
console.log(validateEmail("farhagmail.com"));
console.log(validateEmail("farhagmail@com"));
console.log(validateEmail("farhagmailcom"));