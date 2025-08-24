// Define a Beverage class with properties name, ounces, container, and isCold.
// isCold should always be false at instantiation of an object.
// container should be optional and default to "bottle".

// Add a describe() method that prints a statement using the values stored in the object's other properties. 
// The statement should read differently depending on whether the beverage is cold or not.

class Beverage {
    constructor(name, ounces, isCold = false, container = "bottle") {
        this.name = name;
        this.ounces = ounces;
        this.container = container;
        this.isCold = isCold;
    
    }
    describe()
    {   
    if (this.isCold){
        console.log(`This ${this.ounces} oz. ${this.name} contained in a ${this.container} is cold.`);
    }
    else{
        console.log(`This ${this.ounces} oz. ${this.name} contained in a ${this.container} is luke warm.`);
    }
    }
    
    // Add a refrigerate() method outside the constructor that changes the value of isCold and prints a notification.

    refrigerate()
    {
    this.isCold = true
    console.log(`This ${this.container} of ${this.name} has been refrigerated and now cold.`);
    }  

}



// Instantiate at least 3 different kinds of beverages with unique properties.
// Use the describe() method to print descriptions of each beverage.
// Use the refrigerate() method on one of the beverages, then call describe()  again.
  
let soda = new Beverage("sprite", 16, false, "can");
let matchaLatte = new Beverage("Matcha Latte", 16, false, "glass");
let coldBrew = new Beverage("Cold Brew", 8, false, "can");
let pinotGrigio = new Beverage("Pinot Grigio", 8, false, "glass");

console.log(soda); 
console.log(matchaLatte);
console.log(coldBrew);
console.log(pinotGrigio);

soda.describe();
matchaLatte.describe();
coldBrew.describe();
pinotGrigio.describe();

matchaLatte.refrigerate();





