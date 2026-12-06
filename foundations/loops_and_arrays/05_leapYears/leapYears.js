const leapYears = function(year) {
 const divideByFour = year % 4 ===0;
 const century = year % 100 === 0;
 const  divideByfourHundred = year % 400 === 0;

 if(divideByFour && divideByfourHundred  || !century

  ){
    return true;
  }else{
    return false;
  }
};

// Do not edit below this line
module.exports = leapYears;
