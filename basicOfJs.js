//sum an array
let score = [87,98,89,100,97];
let sum = 0;
for (let i = 0; i<score.length; i++){
sum+=score[i];
}
console.log(sum);

// Find the max
 let subjects = [87, 98, 89, 100, 97];
let max = subjects[0];
for (let i=1; i<subjects.length; i++){
if (subjects[i]>max){
max = subjects[i];
 }
}
console.log("Maxmimum value:" + max);

//find the min
let subjects = [87, 98, 89, 100, 97];
let min = subjects[0];
for (let i=1; i<subjects.length; i++){
if (subjects[i]<min){
min = subjects[i];
}
}
console.log("Minimum value:" + min);

// how many times the m appeared "programming"
let word = "programming";
let count = 0;
for(let i=0;i<word.length;i++){
let ch = word.toLowerCase()[i];
if (ch === "m"){
count++
}
}
console.log("No. of times m appeared: " + count);

//Count vowels AND consonants separately, print both. (Vowels: 3 — o, a, i. Consonants: 8.)
let word = "programming";
let vowels = 0;
let consonants = 0;
for(let i=0; i<word.length;i++){
let ch = word. toLowerCase()[i];
if ("aeiou".includes(ch)){
vowels++;
}
else {
consonants++;
}
}
console.log("vowels : ", vowels);
console.log("consonants: ", consonants);

//Two counts: “Digitext combo”
let mix = "h4t9k2m5p"; 
let num = 0; 
let text =0; 
for (let i=0; i<mix.length;i++){ 
let ch = mix[i]; 
if ("0123456789".includes (ch)){ 
num++ 
}
else{ 
text++ 
} 
} 
console.log("no. of num: " , num);
console.log("no. of text: ", text);

//find duplicates:
let num = [1, 2, 2, 3, 1, 4,3]; 
let duplicate = []; 
for (let i=0;i<num.length;i++){ 
for (let j=0;j<i;j++){ 
if (num[i]===num[j]){ 
duplicate.push(num[i]); 
} 
} 
} 
console.log(duplicate);

