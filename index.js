// Uyga vazifa

// 1-masala
// function isPlaindrome(str){
//     let filter = true
//     for (let i = 0; i < str.length / 2; i++) {
//         if (str[i] !== str[str.length - (i + 1)]) {
//             return false
//         }
//     }

//     if (filter) {
//         return true
//     }else{
//         return false
//     }

// }
// console.log(isPlaindrome("level"));




// 2-masala

// function binaryConverter(numb){
//     let sum = ""
//     let result = ""
//     while (numb > 0){
//         let qoldiq = numb % 2
//         sum += qoldiq
//         numb = Math.floor(numb / 2)
//     }
//     for (let i = sum.length - 1; i >= 0; i--) {
//         result += sum[i]
        
//     }
//     return result
// }
// console.log(binaryConverter(7));


// 3-masala

// function swapElements(arr, numb1, numb2){
//     let result = []
//     for (let i = 0; i < arr.length; i++) {
//         if (numb1 === i) {
//             result.push(arr[numb2])
//         }else if (numb2 === i){
//             result.push(arr[numb1])
//         }else{
//             result.push(arr[i])
//         }
//     }
//     return result
// }
// console.log(swapElements([1, 2, 3, 4], 0, 3));




// 4-masala

// function letterFrequency(str){
//     let obj = {}
//     for (let i = 0; i < str.length; i++) {
//         if (obj[str[i]] === undefined) {
//             obj[str[i]] = 1
//         }else{
//             obj[str[i]] += 1
//         }
//     }
//     return obj

// }
// console.log(letterFrequency("tjavascript"));




// 5-masala
// function isAnagram(str1, str2) {
//     if (str1.length !== str2.length) {
//         return false
//     }
    
//     let str2Arr = str2.split('');

//     for (let i = 0; i < str1.length; i++) {
//         let finder = false
//        for (let j = 0; j < str2Arr.length; j++) {
//         if (str1[i] === str2Arr[j]) {
//             finder = true
//             str2Arr.splice(j, 1);
//             break;
//         }
//         }
//         if (finder !== true) {
//             return false
//         }
//     }
//     return true
    
// }
// console.log(isAnagram("good", "doog"));



// 6-masala
// function longestSubstring(str){
//     let max = 0
//     for (let i = 0; i < str.length; i++) {
//         let obj = {}
//         let counter = 0
//         for (let j = i; j < str.length; j++) {
//             if (obj[str[j]]) {
//             break;
//         }else{
//             counter++
//             obj[str[j]] = 1
//         }
            
//         }
//         if (counter > max) {
//             max = counter
//         }
//     }

//     return max


// }
// console.log(longestSubstring("pwwkew"));




// 7-masala
// function maxSubArraySum(arr) {
//     let temp = arr[0];
//     let max = arr[0];

//     for (let i = 1; i < arr.length; i++) {
//         if (0 > temp) {
//             temp = arr[i];
//         } else {
//             temp += arr[i];
//         }

//         if (temp > max) {
//             max = temp;
//         }
//     }

//     return max;
// }
// console.log(maxSubArraySum([-1, -3, -2]));
// console.log(maxSubArraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4]));

 

// 8-masala
// function findTwoSum(arr, numb){
//     let result = []
//     for (let i = 0; i < arr.length; i++) {
//         for (let j = i; j < arr.length; j++) {
//             if (arr[i] + arr[j] === numb) {
//                 return [arr[i], arr[j]]
//             }
//         }
//     }
//     return null;
// }
// console.log(findTwoSum([2, 7, 11, 15,], 9));




// 9-masala
// function longestConsecutive(arr){
//     let result2 = []
//     let max = 0
//     for (let i = 0; i < arr.length; i++) {
//         let counter = 0
//         let result = []
//         for (let j = i; j < arr.length - 1; j++) {
//             if (arr[j] < arr[j + 1]) {
//             result.push(arr[j])
//             counter++
//         }else{
//             counter++
//             result.push(arr[j])
//             break;
//         }
//         }
//         if (counter > max) {
//             max = counter
//             result2 = result
//         }
//     }

//     return result2
// }
// console.log(longestConsecutive([1, 4, 200, 20, 3]));




// 10-masala
// function PositiveAndNegative(arr){
//     let obj = {
//         positiveSum: 0,
//         negativeSum: 0,
//     }
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] > 0) {
//             obj.positiveSum += arr[i]
//         }else{
//             obj.negativeSum += arr[i]
//         }
//     }

//     return obj
// }
// console.log(PositiveAndNegative([1, -2, 3, -4, 5]));







// Amaliyot

// 1-masala

// function isBalanced(str) {
//     const stack = [];
//     const pairs = {
//         '(': ')',
//         '{': '}',
//         '[': ']'
//     };

//     for (let char of str) {
//         if (pairs[char]) {
//             stack.push(char);
//         } 
//         else if (Object.values(pairs).includes(char)) {

//             if (pairs[stack.pop()] !== char) {
//                 return false;
//             }
//         }
//     }

    
//     return stack.length === 0;
// }


// console.log(isBalanced("({[]})")); 



// 2-masala
// function findTwoLargestNumbers(arr){
//     let engKattasi = arr[0]
//     let engKatta2 = arr[0]
//     let result = []
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] > engKattasi) {
//             engKatta2 = engKattasi
//             engKattasi = arr[i]
//         }else{
//             if (arr[i] < engKattasi && arr[i] > engKatta2) {
//                 engKatta2 = arr[i]
//             }
            
//         }
//     }
//     result.push(engKattasi)
//     result.push(engKatta2)

//     return result
// }
// console.log(findTwoLargestNumbers([10, 11, 5, 20, 8,]));



// 3-masala
// function findTwoLargestNumbers(arr){
//     let engKattasi = arr[0]
//     let engKatta2 = arr[0]
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] > engKattasi) {
//             engKatta2 = engKattasi
//             engKattasi = arr[i]
//         }else{
//             if (arr[i] < engKattasi && arr[i] > engKatta2) {
//                 engKatta2 = arr[i]
//             }
            
//         }
//     }
//    return engKattasi * engKatta2

// }
// console.log(findTwoLargestNumbers([1, 10, 2, 6, 5]));


