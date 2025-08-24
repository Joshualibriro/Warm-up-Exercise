let people = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 32 },
  { name: "Charlie", age: 29 }
];

const oldestPerson = people.reduce((oldest, current) => {
  return current.age > oldest.age ? current : oldest;
});

console.log(oldestPerson);

const oldestPersonAlt = people.reduce((acc, person) => 
  person.age > acc.age ? person : acc
);

console.log(oldestPersonAlt);