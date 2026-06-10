function info(salutation){
    console.log(`${salutation},I am ${this.name} I study at ${this.school} in level${this.level}, in ${this.trade}`);
}
const students=[{name:"Landry",school:"KAGEYO TSS",level:3,trade:"SOD"},
    {name:"Teta",school:"KAGEYO TSS",level:"3",trade:"SOD"},
    {name:"Alsene",school:"KAGEYO TSS",level:4,trade:"SOD"},
    {name:"Birori",school:"KAGEYO TSS",level:4,trade:"SOD"},
];
students.forEach(function(UMUTOZO){
  const information=info.bind(UMUTOZO,"Good afternoon");
});
information();