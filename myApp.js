// Load the MongoDB URI from the private .env file
require('dotenv').config();

const mongoose = require('mongoose');
const run = require('./helper');

// Connect to the MongoDB Atlas cluster using the URI stored in .env
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Schema & Model 

// Person schema: name is required, age is a number, favoriteFoods is an array of strings
const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String],
});

const Person = mongoose.model('Person', personSchema);

// Create and Save a Record 
const createAndSavePerson = (done) => {
  const person = new Person({
    name: 'John Doe',
    age: 25,
    favoriteFoods: ['pizza', 'sushi'],
  });

  run(() => person.save(), done);
};

// Create Many Records 
const createManyPeople = (arrayOfPeople, done) => {
  run(() => Person.create(arrayOfPeople), done);
};

// Use model.find() 
const findPeopleByName = (personName, done) => {
  run(() => Person.find({ name: personName }), done);
};

// Use model.findOne() 
const findOneByFood = (food, done) => {
  run(() => Person.findOne({ favoriteFoods: food }), done);
};

// Use model.findById() 
const findPersonById = (personId, done) => {
  run(() => Person.findById(personId), done);
};

// Classic Update: Find, Edit, then Save 
const findEditThenSave = (personId, done) => {
  run(async () => {
    const person = await Person.findById(personId);
    person.favoriteFoods.push('hamburger');
    return person.save();
  }, done);
};

// New Update: model.findOneAndUpdate() 
const findAndUpdate = (personName, done) => {
  // { new: true } makes findOneAndUpdate return the updated document
  run(
    () => Person.findOneAndUpdate({ name: personName }, { age: 20 }, { new: true }),
    done
  );
};

// Delete One Document 
const removeById = (personId, done) => {
  // findByIdAndRemove was removed in Mongoose 7+; findByIdAndDelete is its replacement
  run(() => Person.findByIdAndDelete(personId), done);
};

// Delete Many Documents 
const removeManyPeople = (done) => {
  // Model.remove() was removed in Mongoose 7+; deleteMany() is its replacement
  run(() => Person.deleteMany({ name: 'Mary' }), done);
};

// Chain Search Query Helpers 
const queryChain = (done) => {
  run(
    () =>
      Person.find({ favoriteFoods: 'burritos' })
        .sort({ name: 1 })
        .limit(2)
        .select('-age'),
    done
  );
};

// Exports used by the test suite

exports.PersonModel = Person;
exports.createAndSavePerson = createAndSavePerson;
exports.findPeopleByName = findPeopleByName;
exports.findOneByFood = findOneByFood;
exports.findPersonById = findPersonById;
exports.findEditThenSave = findEditThenSave;
exports.findAndUpdate = findAndUpdate;
exports.createManyPeople = createManyPeople;
exports.removeById = removeById;
exports.removeManyPeople = removeManyPeople;
exports.queryChain = queryChain;
