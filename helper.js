const run = (asyncFn, done) => {
  asyncFn().then((data) => done(null, data)).catch((err) => done(err));
};

module.exports = run;
