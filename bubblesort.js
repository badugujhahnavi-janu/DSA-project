function bubbleSort(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    return arr;
}

// Array to sort
let prices = [3000, 1500, 2000, 1000];

// Print original array
console.log("Original Prices:", prices);

// Call the function
let sortedPrices = bubbleSort(prices);

// Print sorted result
console.log("Sorted Prices:", sortedPrices);