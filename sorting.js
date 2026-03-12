// Array of destinations
let destinations = ["Hyderabad", "Delhi", "Mumbai", "Goa"];

// Searching function
function searchPlace(place) {
    for (let i = 0; i < destinations.length; i++) {
        if (destinations[i].toLowerCase() === place.toLowerCase()) {
            return "Destination Found";
        }
    }
    return "Destination Not Found";
}

// Call the function
let result = searchPlace("Goa");

// Print result
console.log(result);