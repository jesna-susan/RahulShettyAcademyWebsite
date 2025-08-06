module.exports= class Person{
    age=25
    get location(){
        return "Canada"
    }
    constructor(firstname, lastname){
        this.firstname=firstname;
        this.lastname=lastname;
    }
    fullname(){
        return this.firstname+this.lastname
    }
    
        
    
}
// let person =new Person("sara","wilson")
// console.log(person.age)
// console.log(person.location)
// console.log(person.fullname())
    