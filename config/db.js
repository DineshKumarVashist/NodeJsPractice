import { Sequelize  } from "sequelize";

const sequelize = new Sequelize('test' ,'root' , '',{
    host : 'localhost',
    dialect : 'mysql'
})

sequelize.authenticate()
.then(()=>{
    console.log('my sql connected');
})
.catch((err)=>{
    console.log('error connecting mysql = ' + err)
})

export default sequelize;