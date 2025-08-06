//variables and print
console.log("Hello World!")
let a =  5;
console.log(typeof(null))
let name = "jesna"
let flag = true;

//loops
if (flag) {
    console.log("Basics of js")
}else{
    return !flag;
}

while(a>3){
    console.log("while loop")
    a = a-1;
}

do{
    console.log("do while loop")
}while(a!=3);

//arrays
let arr = [23, "Jesna", 'Susan', true, 77, 88]
subarr=arr.slice(2,5);  //don't have to give var before subarr because we are slicing an array variable that will auto assign subarr as an array variable. js intelligence!
console.log(subarr);

for(let i =0;i<arr.length;i++){
    console.log(arr[i])
}

console.log(arr);

console.log(arr.length);

arr.push(20);
console.log(arr);

arr.pop();
console.log(arr);

arr.unshift(90);
console.log(arr);

console.log(arr.indexOf(23));

console.log(arr.includes(8));

//filter
arr.filter((e)=>e.toString().startsWith('J')).forEach((e)=>console.log(e));

marks=[7,8,47,9,10,77];
console.log(marks)

//reduce
var total = marks.reduce((sum,mark)=>sum+mark,0);
console.log(total)

let newarr = marks.filter((e)=>e%2==0)
console.log(newarr)

//map and sort
marks.filter((e)=>e%2==0).map((e)=>e*2).sort().forEach((e)=>console.log(e));
console.log(marks.sort((a,b)=>a-b))
console.log(2+'2')


//functions
function add(a,b){
    console.log(a+b);
}
add(2,4)

//anonymous functions
let sum = function(c,d){
    return c+d
}
console.log(sum(9,7));

//or 
let sum2 = (c,d)=>(c+d)
console.log(sum2(3,6))

//strings
let day = 'tuesday is good day'
let subday = day.split("s")
let subday2=day.slice(3,9)
console.log(subday)
console.log(subday2)
console.log(subday[1].length)
console.log(subday[2].trim().length)
let n1 = '34'
let n2 = '32'
let totalsum = parseInt(n1)+parseInt(n2)
console.log(totalsum.toString())
console.log(day.indexOf("day"))
console.log(day.indexOf("day",5))

//javascript objects
let person = {
    firstname: 'Jesna',
    lastname: 'Susan Reji',
    fullname: function(){
        return (this.firstname+ " " +this.lastname)
    },
}
console.log(person.firstname)
console.log(person['lastname'])
console.log(person.fullname())
//have to give brackets for functions other ppties give it with key 
person.gender='female'
console.log(person)
// it only prints the object as it is, not the return value of the fullname() function
delete person.gender
console.log('gender' in person) //checking if gender in person
for(let key in person){
    console.log(person[key])
}
// it only prints the object as it is, not the return value of the fullname() function






