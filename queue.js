let requestQueue = [];

function addRequest(request) {
    requestQueue.push(request);
    console.log("Request added:", requestQueue);
}

function processRequest() {
    let processed = requestQueue.shift();
    console.log("Request processed:", processed);
    console.log("Queue now:", requestQueue);
}

// Add requests
addRequest("User Booking 1");
addRequest("User Booking 2");
addRequest("User Booking 3");

// Process request
processRequest();