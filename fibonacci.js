function generateFibonacci() {
    let n = Number(document.getElementById("number").value);
    let result = document.getElementById("result");

    if (n <= 0) {
        result.innerText = "Please enter a valid number.";
        return;
    }

    let a = 0, b = 1;
    let series = "";

    for (let i = 0; i < n; i++) {
        series += a + " ";
        let next = a + b;
        a = b;
        b = next;
    }

    result.innerText = "Fibonacci Series: " + series;
}
