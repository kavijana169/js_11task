 let students = [
  {
    name: "Priya",
    dob: new Date("2015-03-10"),
    marks: [45, 78, 62, 55]
  },
  {
    name: "Sanjeev",
    dob: new Date("2014-08-22"),
    marks: [35, 42, 28, 50]
  },
  {
    name: "Harini",
    dob: new Date("2015-11-05"),
    marks: [80, 90, 85, 95]
  }
];

//1.Check if the student passed or failed (average  40) 

let marks=35
if(marks<=40){
    console.log('fail');
    
}
else if(marks==40) {
    console.log('average');
    
}

else{
    console.log('pass');
    
}


// 2. **Text Analysis Tool**

//Count total words using loops.
let wrd = "Raji has 3 cats and 2 dogs. She loves programming and practices coding every day.";

let words = wrd.split(" "); 
let count = 0;

for (let i = 0; i < words.length; i++) {
  if (words[i]) { 
    count++;
  }
}

console.log("Total words:", count);


//Count total vowels and consonants.

let str = "Raji has 3 cats and 2 dogs. She loves programming and practices coding every day.";

let vowels = 0;
let consonants = 0;

str = str.toLowerCase();

for (let i = 0; i < str.length; i++) {
  let vc = str[i];

  if ("aeiou".includes(vc)) {
    vowels++;
  } 
  else if (vc >= "a" && vc <= "z") {
    consonants++;
  }
}

console.log("Vowels:", vowels);
console.log("Consonants:", consonants);


//Replace all numbers in the text with `#` using RegExp


let text = "Raji has 3 cats and 2 dogs. She loves programming and practices coding every day.";

let tn = text.replace(/\d/g, "#");

console.log(tn);


//Print all words longer than 5 characters.


let char = "Raji has 3 cats and 2 dogs. She loves programming and practices coding every day.";

let wordss = char.split(" "); 

for (let i = 0; i < wordss.length; i++) {
  let word = wordss[i];
  if (word.length > 5) {
    console.log('longer then 5 char =',word);
  }
}
