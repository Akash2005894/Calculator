let currentMode = "calc";

function switchMode() {
    if (currentMode === "calc") {
        document.getElementById("calcMode").classList.add("hidden");
        document.getElementById("stringMode").classList.remove("hidden");
        document.getElementById("title").innerText = "🔤 String Operations";
        document.getElementById("subtitle").innerText = "Advanced String Utilities";
        currentMode = "string";
    } else {
        document.getElementById("stringMode").classList.add("hidden");
        document.getElementById("calcMode").classList.remove("hidden");
        document.getElementById("title").innerText = "🧮 Sci Calculator";
        document.getElementById("subtitle").innerText = "Advanced Scientific Calculator";
        currentMode = "calc";
    }
}

/* Calculator logic */

function appendValue(val) {
    let d = document.getElementById("display");
    if (d.value === "0") d.value = "";
    d.value += val;
}

function clearDisplay() {
    document.getElementById("display").value = "0";
}

function deleteLast() {
    let d = document.getElementById("display");
    d.value = d.value.slice(0, -1) || "0";
}

function convertTrig(expr) {
    return expr
        .replace(/sin\(/g, "Math.sin(Math.PI/180*")
        .replace(/cos\(/g, "Math.cos(Math.PI/180*")
        .replace(/tan\(/g, "Math.tan(Math.PI/180*");
}

function calculate() {
    let d = document.getElementById("display");
    try {
        let expr = convertTrig(d.value);
        d.value = eval(expr);
    } catch {
        d.value = "Error";
    }
}

/* String Operations */

function strOp(type) {
    let s = document.getElementById("stringInput").value;
    let r = "";

    switch(type) {
        case "upper": r = s.toUpperCase(); break;
        case "lower": r = s.toLowerCase(); break;
        case "reverse": r = s.split("").reverse().join(""); break;
        case "length": r = s.length; break;
        case "palindrome": r = (s === s.split("").reverse().join("")) ? "Palindrome" : "Not Palindrome"; break;
        case "removeSpaces": r = s.replace(/\s+/g, ""); break;
        case "words": r = s.trim().split(/\s+/).length; break;
        case "vowels": r = (s.match(/[aeiou]/gi) || []).length; break;
        case "consonants": r = (s.match(/[bcdfghjklmnpqrstvwxyz]/gi) || []).length; break;
        case "digits": r = (s.match(/\d/g) || []).length; break;
        case "special": r = (s.match(/[^a-z0-9\s]/gi) || []).length; break;
        case "capitalize": r = s.replace(/\b\w/g, c => c.toUpperCase()); break;
        case "toggle": r = s.split("").map(c => c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()).join(""); break;
        case "nodup": r = [...new Set(s)].join(""); break;
        case "first": r = s.charAt(0); break;
        case "last": r = s.charAt(s.length-1); break;
        case "anagram": r = "Sort letters to compare anagrams"; break;
    }

    document.getElementById("stringResult").value = r;
}
