const { port } = require("./src/config/app.config");
const app = require("./app");

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});