function printHourglass(n) {
    for (let i = n; i >= 1; i--) {
        let line = "";
        for (let s = 1; s <= n - i; s++) {
            line += " ";
        }
        for (let j = 1; j <= 2 * i - 1; j++) {
            line += "*";
        }
        console.log(line);
    }

    for (let i = 2; i <= n; i++) {
        let line = "";
        for (let s = 1; s <= n - i; s++) {
            line += " ";
        }
        for (let j = 1; j <= 2 * i - 1; j++) {
            line += "*";
        }
        console.log(line);
    }
}

printHourglass(4);