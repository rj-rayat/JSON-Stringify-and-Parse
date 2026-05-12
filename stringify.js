const biodata= {
    name:"Rj Rayat",
    age : 25,
    address:"Feni",
    skill:["Coding", "Writing"]


}

const json = JSON.stringify(biodata)
console.log(json)

const object = JSON.parse(json);
console.log(object)