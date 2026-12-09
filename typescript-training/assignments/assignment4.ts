//Conditional statements & loops

/*
Assignment -4 (Conditional Statements & Loops)

Bank Transactions
Positive value refers Credit and Negative refers Debit Transaction
Transactions Amount
1 50000
2 -2000
3 3000
4 -15000
5 -200
6 -300
7 4000
8 -3000

First Store all the transactions in any data structure of Your Choice from collections, and by using
Loops and conditional statements
1. Print total number of credit and debit transactions completed
2. Print the total amount credited and debited in account
3. Print total amount remaining at the end in Bank Account
4. If any transaction limit exceeds +/- 10000 then print the message “Suspicious credit/ debit
Transaction with Amount” and also print total number of suspicious transactions
*/


//total transactions
let allTransactions : Map<number,number> = new Map([
    [1, 50000],
    [2, -2000],
    [3, 3000],
    [4, -15000],
    [5, -200],
    [6, -300],
    [7, 4000],
    [8, -3000]
]);
    

let creditCount : number = 0;
let debitCount : number = 0;
let totalCredit : number = 0;
let totalDebit : number = 0;
let remainingBalance  = 0;
let suspeciousCount = 0;


for(let [transactionNumber, amount] of allTransactions){
//To Print total amount remaining at the end in Bank Account    
remainingBalance = amount + remainingBalance;



if(amount > 0){
creditCount++;         //to find total number of credit
totalCredit = totalCredit + amount;       //total amount credited

//suspecious credit transaction
if(amount > 10000){
suspeciousCount++;
console.log(`Suspicious credit Transaction with ${amount}`);
}

}else if(amount < 0){
debitCount++;       //total no.of debit
totalDebit = totalDebit + amount;    //total amount debited

//suspecious debit transaction
if(amount < -10000){
suspeciousCount++ ;
console.log(`Suspicious debit Transaction with ${amount}`); 
}

}

}

console.log(`remaining balance ${remainingBalance}`);
console.log(`Total number of credit transactions ${creditCount}`);
console.log(`Total credit amount ${totalCredit}`);
console.log(`Total number of debit transactions ${debitCount}`);
console.log(`Total debit amount ${totalDebit}`);