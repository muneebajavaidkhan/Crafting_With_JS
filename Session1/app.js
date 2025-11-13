console.log("Hello World");

class Car{

    model = "Audi"; //properties
    year = 2020;

    running(){ //method
      console.log("Car name is " + this.model+ " and year is " + this.year);
    }

   
}
let c = new Car();
c.running();
