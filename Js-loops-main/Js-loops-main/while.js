let i = 5;

while (i >= 1) {
    let star = "";
    let j = 1;

    while (j <= i) {
        star += "*";
        j++;
    }

    console.log(star);
    i--;
}