let prices = [100, 200, 300, 400];

console.log("Giá trị các phần tử là: ");
for (let price of prices) {
    console.log(price);
}

console.log("Index của các phần tử là: ");
for (let index in prices) {
    console.log(index);
}

let sum = 0;
for (let i = 0; i < prices.length; i++) {
    if (i % 2 === 0) {
        sum += prices[i]
    };
}
console.log("Tổng các phần tử ở index chẵn là: ", sum);
