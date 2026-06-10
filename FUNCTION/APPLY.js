//apply 1
function Introduce(greeting,punctuation){
    console.log(`${greeting},I'm ${this.name} ${punctuation}`);

}
const person={name:"Joo"};
Introduce.apply(person,["Hi","!"]);
//apply 2
function Info(Salutation){
    console.log(`${Salutation},I'm ${this.name},I study at ${this.School} in level ${this.level} in ${this.trade} happy to be there`)
}
const student={name:"UMUTOZO Edouige",School:"KAGEYO TSS",level:"3",trade:"SOD"};
Info.apply(student,["Good after noon class"]);