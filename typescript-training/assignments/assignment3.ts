//Conditional-Statement

/*A bank evaluates loan applicants based on the following criteria:
1. Credit Score:
o If the credit score is above 750, the loan is automatically approved.
o If the credit score is between 650 and 750, additional checks are performed.
o If the credit score is below 650, the loan is denied.

2. Income:
o For credit scores between 650 and 750, the customer’s income must be at least $50,000
for the loan to be considered.

3. Employment Status:
o If the customer’s income is at least 50,000, the system checks whether the customer is
employed.
o If the customer is unemployed, the loan is denied.
4. Debt-to-Income Ratio:
o If the customer is employed, the system checks the debt-to-income (DTI) ratio.
o If the DTI ratio is less than 40%, the loan is approved.
o If the DTI ratio is 40% or greater, the loan is denied.
*/


//Create common function and then based on below details, print whether user is eligible to get the loan or not
//customerName = "John Doe";
//creditScore = 720;
//income = 55000.0;
//isEmployed = true;
//debtToIncomeRatio = 35.0;


//Given data
custDetails(
    "John Doe",
    720,
    55000.0,
    true,
    35.0
);

function custDetails(
customerName : string,
creditScore : number,
income : number,
isEmployed : boolean,
debtToIncomeRatio : number
):void{




// 1. Credit Score check
 if(creditScore > 750) {
    console.log ("The loan is automatically approved");
 }else if(creditScore >= 650 && creditScore <= 750){   //If the credit score is between 650 and 750, additional checks are performed.
    console.log("Additional checks are performed");
    //To check income
    if(income < 50000){
        console.log("Income is less than 50000 so loan is cancelled");
    }else if(income >= 50000){
        //If Income is atleast 50000 and employement status is checked
        if(!isEmployed){
            console.log("Customer is unemployed so loan is cancelled")
        }

//If the customer is employed, the system checks the debt-to-income (DTI) ratio.
//If the DTI ratio is less than 40%, the loan is approved.
        if(debtToIncomeRatio<40){
            console.log("Loan is approved");
        }else{
            console.log("Loan is denied as debtToIncomeRatio is greater than 40%")
        }
    }

 }else {
    console.log("The loan is denied");
 }
}
