let bookingStack = [];

function addBooking(data) {
    bookingStack.push(data);
    console.log("Booking Added:", bookingStack);
}

function removeBooking() {
    bookingStack.pop();
    console.log("Last Booking Removed:", bookingStack);
}