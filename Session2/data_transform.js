const mockData = [
    {
        id:1,
        name :"Alice",
        age:25
    },
    {
        id:2,
        name:"Bob",
        age:30
    },{
        id:3,
        name:"Charlie",
        age:35
    }
]
//Data Transformation function convert age to years left until 100
function transformData(data){
    return data.map(person=>({
        person,
        yearsLeftUntil100: 100 - person.age
    }))

}

console.log("Transformed Data",transformData(mockData));