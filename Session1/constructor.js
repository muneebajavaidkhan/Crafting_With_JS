class Car{
models;
years;
    constructor(model,year){
        this.models = model; //2020
        this.years = year; //Audi
    }

    displayInfo(){
        console.log(this.models + " " + this.years);
    }
}
const mycar = new Car(2020,"Audi");
mycar.displayInfo();