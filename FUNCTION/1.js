function getGrade(score) {
    let grade;
    
    switch (Math.floor(score / 10)) {
        case 10:
        case 9:
            grade = 'A';
            break;
        case 8:
            grade = 'B';
            break;
        case 7:
            grade = 'C';
            break;
        case 6:
            grade = 'D';
            break;
        case 5:
            grade = 'E';
            break;
        default:
            grade = 'F';
    }
    
    return grade;  // Send the grade back
}

// Now you can use it many times!
let student1 = getGrade(58);
let student2 = getGrade(92);
let student3 = getGrade(45);
let student4 = getGrade(1);

console.log(student1);  // E
console.log(student2);  // A
console.log(student3);  // F
console.log(student4);  // F