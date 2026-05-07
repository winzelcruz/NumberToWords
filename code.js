function convertNumberToWords(iNumber) {
    console.log("Input: ", iNumber);
    
    if(iNumber > 0 && iNumber < 1000 && !isNaN(iNumber)) {
        let aOnes = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"]; 
        let aTenToNineteen = ["Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
        let aTwentyToNinety = ["Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "NInety"]
        var sOutput = "";
        
        if(iNumber >= 100) {
            let iFirstDigit = Math.floor(iNumber/100);
            sOutput = aOnes[iFirstDigit] + " Hundred ";
            iNumber %= 100;
        } 
        
        if (iNumber >= 10 && iNumber <= 19) { 
            sOutput += aTenToNineteen[iNumber%10];
        }

        if (iNumber >= 20 && iNumber <= 99) {
            let iTensDigit = Math.floor(iNumber / 10); 
            
            sOutput += aTwentyToNinety[iTensDigit - 2] + " ";
            iNumber %= 10; 
        }
        
        if (iNumber > 0 && iNumber < 10) {
            sOutput += aOnes[iNumber];
        }
        
        console.log("Output: ", sOutput);
    } else {
        console.log("Invalid number. Please enter a new number ranging 1-999.");
    }
}

convertNumberToWords(-42);