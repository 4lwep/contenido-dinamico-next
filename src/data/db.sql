--Base de datos de productos

DROP DATABASE IF EXISTS productos;

CREATE DATABASE productos;
USE productos;


CREATE TABLE productos (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(200) NOT NULL,
    descripcion VARCHAR(200),
    precio DECIMAL(10,2),
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO productos (nombre, descripcion, precio) 
VALUES 
  ('Monitor 17 pulgadas', 'Monitor plano LCD', 110.22),
  ('Teclado', 'Teclado USB en español', 20.12),
  ('Impresora', 'Impresora láser a color', 360.05);

-- Base de datos de clientes

drop database if exists clientes;
create database clientes;
use clientes;

CREATE TABLE clientes (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(200) NOT NULL,
    apellido VARCHAR(200),
    edad INT,
    correo VARCHAR(200)
);

INSERT INTO clientes (nombre, apellido, edad, correo) 
VALUES 
  ('Carmen', 'Carmona', 20, 'carlar@gmail.com'),
  ('Víctor', 'Tebas', 25, 'victeb@gmail.com'),
  ('Meri', 'Vargas', 32, 'mervar@gmail.com');
