let i = 1;
let n = 5;

do {
    let space = "";
    let star = "";

    let j = 1;
    do {
        space += " ";
        j++;
    } while (j <= n - i);

    let k = 1;
    do {
        star += "*";
        k++;
    } while (k <= (2 * i - 1));

    console.log(space + star);
    i++;
} while (i <= n);