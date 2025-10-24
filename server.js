// here, we import the app object we created in app.js
// and we get it to start listenig for requests ona  specified port
// NOT ES6 modules like we've seen in class, these are
// CommonJS modules - uses require() instead of import and
// module.exports instead of export or export default
const app = require("./app");

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server alive on port ${PORT}`);
});
