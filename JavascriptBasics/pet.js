const Person = require('./Person')
class Pet extends Person{
	get location(){
		return "Blue Cross"
    }
	constructor(firstname,lastname){
		super(firstname,lastname)
	}
}
let pet = new Pet("amy","jackson")
console.log(pet.age)
console.log(pet.location)
console.log(pet.fullname())
