class Car{

    #years; //private property
    makes;
    models;
    constructor(make,model,year){
        this.makes = make;
        this.models = model;
        this.#years = year;
    }
    get yearss(){
        return this.#years;
    }
    set yearss(newyear){
        if(newyear >1900){
            this.#years = newyear;
        }else{
            console.log("Invalid year");
        }
    }
}

const myCars = new Car('Toyota','Camry',2020);
console.log("My car is " + myCars.makes + " " + myCars.models + " " + myCars.yearss);

console.log( "Using gettter to get year: "+myCars.yearss);

myCars.yearss = 1800;
console.log( "Using setter to set year: "+myCars.yearss);


