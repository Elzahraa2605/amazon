import { Sequelize } from "sequelize";

const sequelize = new Sequelize("amazondb", "root", "", {
  host: "localhost",
  dialect: "mysql", // works with MariaDB too
});


export default sequelize