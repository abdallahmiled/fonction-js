// Fonctions de manipulation de chaînes de caractères
function reverseString(str) {
    return str.split("").reverse().join("");
}

function calculCharacters(str){
    return str.length;
}

function firstMajus(sentence){
    var words = sentence.split(" ");
    var result = "";
    for (var i = 0; i < words.length; i++){
        result += words[i][0].toUpperCase() + words[i].slice(1) + " ";
    }
    return result.trim();
}

// Fonctions de tableau
function findMax(arr){
    var max = arr[0];
    for (var i = 1; i < arr.length; i++){
        if(arr[i] > max) max = arr[i];
    }
    return max;
}

function findMin(arr){
    var min = arr[0];
    for (var i = 1; i < arr.length; i++){
        if(arr[i] < min) min = arr[i];
    }
    return min;
}

function sumArray(arr){
    var sum = 0;
    for(var i=0; i<arr.length; i++) sum += arr[i];
    return sum;
}

function filterEven(arr){
    var result = [];
    for(var i=0; i<arr.length; i++){
        if(arr[i] % 2 === 0) result.push(arr[i]);
    }
    return result;
}

// Fonctions mathématiques
function factorial(n){
    var result = 1;
    for(var i=1; i<=n; i++) result *= i;
    return result;
}

function isPrime(n){
    if(n<=1) return false;
    for(var i=2; i<n; i++){
        if(n % i === 0) return false;
    }
    return true;
}

function fibonacci(n){
    var sequence = [];
    if(n>=1) sequence.push(0);
    if(n>=2) sequence.push(1);
    for(var i=2; i<n; i++){
        sequence.push(sequence[i-1] + sequence[i-2]);
    }
    return sequence;
}
