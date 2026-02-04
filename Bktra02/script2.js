let arr = [100, 200, 300, 400];
for (let i of arr) {
    console.log(i);
}
for (let index in arr) {
   console.log(index);
}
let sum=0;
for(let i= 0;i<arr.length;i+=2){
    sum += arr[i]
}
console.log(`Tổng các phần tử trong mảng: ${sum}`);
