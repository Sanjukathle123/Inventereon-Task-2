let marks = {
    math: 85,
    science: 90,
    english: 78,
    CS: 95
};

let total = 0;

for (let subject in marks) {
    console.log(subject + " marks = " + marks[subject]);
    total += marks[subject];
}

console.log("Total marks =", total);