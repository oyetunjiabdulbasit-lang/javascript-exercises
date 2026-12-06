const repeatString = function(message, times) {
  if(times < 0)return `'Error'`;

  let result= '';
  for (let i = 0; i < times; i++){
      result += message;
    }
    return result

};


// Do not edit below this line
module.exports = repeatString;
