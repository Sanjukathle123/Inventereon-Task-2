let arr = [10, 5, 8, 2, 15];

let smallest;

for (let i = 0; i < arr.length; i++) {
    smallest = arr[i];

    for (let j = 0; j < arr.length; j++) {
        if (arr[j] < smallest) {
            smallest = arr[j];
        }
    }
    break;   
}

console.log("Smallest element:", smallest);