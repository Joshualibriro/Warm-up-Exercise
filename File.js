let users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" }
];

const names = users.map(user => user.name);

console.log(names);

const namesAlt = users.map(function(user) {
  return user.name;
});

console.log(namesAlt);