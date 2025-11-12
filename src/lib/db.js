import mysql from 'mysql2/promise';

const DATABASE_PRODUCTOS_URL='mysql://alfre:3366@localhost:3306/productos'
export const dbP = await mysql.createConnection(DATABASE_PRODUCTOS_URL)

const DATABASE_CLIENTES_URL='mysql://alfre:3366@localhost:3306/clientes'
export const dbC = await mysql.createConnection(DATABASE_CLIENTES_URL)