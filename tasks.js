//Task_1--------------------------------------
function checkElem(num)
{
    if (num % 7 == 0) aleart (true)
    else alert(false)
} 
checkElem(13)

//Task_2--------------------------------------
function changeElem(array, n)
{
    new_arr = []
    for (let i=0; i<array.length; i++)
    {
        new_arr += array[i]*n
    }
    
    return new_arr
}
let array = [1,2,3,4]
let result = changeElem(array,3)
console.log(result)

//Task_3--------------------------------------
function sumElems(array) {
    let sum = 0;
    
    for (let i = 0; i < array.length; i++) 
    {
        let num = Number(array[i]);
        
        if (!isNaN(num)) sum += num
    }
    
    return sum;
}

let array_1 = ['10', 'Строка', '5g', '15', '05'];
let result_1 = sumElems(array_1);
console.log(result_1); 

//Task_4--------------------------------------
function reverseIndex(array)
{
    new_arr=[]
    for(let i = array.length - 1; i >= 0; i--)
    {
        new_arr.push(array[i])
    }
    return new_arr
}
let array_2 = [1,2,3,4,5]
console.log(reverseIndex(array_2))

//Task_5--------------------------------------
function checkElem(array, callback) 
{
    for(let i = 0; i < array.length; i++) 
    {
        if(callback(array[i])) return true
    }
    return false
}

let array_3 = [1, 2, 3, 4];
let result_2 = checkElem(array_3, (elem) => elem == 3);
console.log(result_2) 

