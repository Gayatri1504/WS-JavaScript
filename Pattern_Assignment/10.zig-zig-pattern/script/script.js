function printZigZag(n) {
    let period = 2 * (n - 1);     
    let totalCols = period * 2;    

    for (let i = 0; i < n; i++) {
        let line = "";
        for (let j = 0; j <= totalCols; j++) {
            if (j % period === n - 1 - i || j % period === n - 1 + i) {
                line += "*";
            } else {
                line += " ";
            }
        }
        console.log(line);
    }
}

printZigZag(5);