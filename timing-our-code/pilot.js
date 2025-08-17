function addUpTo(n) {
    let total = 0;
    for (let i = 0; i <= n; i++) {
        total += i;
    }
    return total;
}

function addUpTo2(n) {
    return n * (n + 1) /2;
}

// console.log("1 - ", addUpTo(100));

// console.log("2 - ", addUpTo2(100));

let t1 = performance.now()
addUpTo2(10000000000000000000000);
let t2 = performance.now();

console.log(`Time elapsed: ${(t2-t1) / 1000} seconds.`);