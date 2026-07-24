// Populates the "people" collection so it becomes visible in Compass,
// then exercises each function exported by myApp.js and logs the result.
const mongoose = require('mongoose');
const app = require('./myApp');

const samplePeople = [
  { name: 'Mary', age: 22, favoriteFoods: ['burritos', 'pasta'] },
  { name: 'Alice', age: 30, favoriteFoods: ['burritos', 'salad'] },
  { name: 'Bob', age: 45, favoriteFoods: ['pizza'] },
];

const wait = (fn, ...args) =>
  new Promise((resolve, reject) => {
    fn(...args, (err, data) => (err ? reject(err) : resolve(data)));
  });

const main = async () => {
  // Wait for the connection opened by myApp.js before running any query
  await mongoose.connection.asPromise();

  const created = await wait(app.createAndSavePerson);
  console.log('createAndSavePerson ->', created.name);

  const many = await wait(app.createManyPeople, samplePeople);
  console.log('createManyPeople ->', many.map((p) => p.name));

  const byName = await wait(app.findPeopleByName, 'Mary');
  console.log('findPeopleByName("Mary") ->', byName.length, 'match(es)');

  const byFood = await wait(app.findOneByFood, 'burritos');
  console.log('findOneByFood("burritos") ->', byFood.name);

  const edited = await wait(app.findEditThenSave, byFood._id);
  console.log('findEditThenSave ->', edited.favoriteFoods);

  const updated = await wait(app.findAndUpdate, 'Bob');
  console.log('findAndUpdate("Bob") -> age', updated.age);

  const chained = await wait(app.queryChain);
  console.log('queryChain (burritos, sorted, limit 2, no age) ->', chained);

  await mongoose.connection.close();
  console.log('Done. Open Compass on mongodb://localhost:27018 and check the "userManagment" database.');
};

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
