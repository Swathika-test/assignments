//Array

/* Problem: Multi-Dimensional Array Practice
1. Create a 3D array to represent the following data:
o Semesters as the first dimension.
o Subjects and Marks as the second dimension.
o Actual values for Subject Names and Marks as the third dimension.
2. From the array:
o Print Semester 3 - Subject 4 and Subject 5 Names.
o Print Semester 5 - Subject 3 and Subject 6 marks

Semester Subject 1 Subject 2 Subject 3 Subject 4 Subject 5 Subject 6
Sem 1 Mathematics I Physics Chemistry Computer Programming Engineering Drawing Basic Electrical Eng.
Marks 78 85 91 74 88 79
Sem 2 Mathematics II Mechanics Environmental

Sci. Basic Electronics Engineering Physics Engineering Graphics

Marks 82 77 93 69 84 90
Sem 3 Data Structures Discrete
Mathematics
Digital
Electronics Operating Systems Signals and Systems Object-Oriented Prog.

Marks 88 81 76 92 85 78
Sem 4 Algorithms Computer
Networks

Database
Systems Microprocessors Communication Eng. Software Engineering

Marks 91 73 89 80 76 87
Sem 5 Probability &
Stats

Machine
Learning Compiler Design Theory of Computation Embedded Systems Computer Graphics

Marks 86 88 84 95 73 90
*/


let semesters = [
    //Semester 1:
    [
    ["Mathematics I" , 78],
    ["Physics" , 85],
    ["Chemistry" , 91],
    ["Computer Programming" , 74],
    ["Engineering Drawing" , 88],
    ["Basic Electrical Eng" , 79]
    ],

    //Semester 2:
    [
        ["Mathematics II" , 82],
        ["Mechanics" , 77],
        ["Environmental Sci." , 93],
        ["Basic Electronics" , 69],
        ["Engineering Physics" , 84],
        ["Engineering Graphics" , 90]
    ],

    //Semester 3:
    [
        ["Data Structures" , 88],
        ["Discrete Mathematics" , 81],
        ["Digital Electronics" , 76],
        ["Operating Systems" , 92],
        ["Signals and Systems" , 85],
        ["Object-Oriented prog." , 78]
    ],

    //Semester 4:
    [
        ["Algorithms" , 91],
        ["Computer Networks" , 73],
        ["Database Systems" , 89],
        ["Microprocessors" , 80],
        ["Communication Eng." , 76],
        ["Software Engineering" , 87]
    ],

    //Semester 5:
    [
        ["Probability and stats" , 86],
        ["Machine Learning" , 88],
        ["Compiler Design" , 84],
        ["Theory of Computation" , 95],
        ["Embedded Systems" , 73],
        ["Computer Graphics" , 90]
    ]
]

//Print Semester 3 - Subject 4 and Subject 5 Names.
// To Print Semester 3 - Subject 4 Name.
console.log("Print Semester 3 - Subject 4 Name:" , semesters[2][3][0]);

//To Print Semester 3 - Subject 5 Name.
console.log("Print Semester 3 - Subject 4 Name:" , semesters[2][4][0]);


//Print Semester 5 - Subject 3 and Subject 6 marks
//To Print Semester 5 - Subject 3 mark.
console.log("Print Semester 5 - Subject 3 mark:" , semesters[4][2][1]);

//Print Semester 5 - Subject 6 mark.
console.log("Print Semester 5 - Subject 6 mark:" , semesters[4][5][1]);
