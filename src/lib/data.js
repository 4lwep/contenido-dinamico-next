"use server";

import { dbP, dbC } from "@/lib/db";

// BASE DE DATOS

export async function obtenerProductosDB(query) {
  const sql = "select * from `productos` where nombre like ?";
  const values = [`%${query}%`];
  const [productos] = await dbP.query(sql, values);

  // Introducimos un retardo artificial
  // await new Promise(resolve => setTimeout(resolve, 2000))

  return productos;
}

export async function obtenerProductoDB(id) {
  const sql = "select * from productos where id = ?";
  const values = [id];
  const [rows] = await dbP.query(sql, values);

  // Introducimos un retardo artificial
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return rows[0];
}

export async function obtenerClienteDB(id) {
  const sql = "select * from clientes where id = ?";
  const values = [id];
  const [rows] = await dbC.query(sql, values);

  // Introducimos un retardo artificial
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return rows[0];
}

export async function obtenerClientesDB(query) {
  const sql = "select * from `clientes` where nombre like ?";
  const values = [`%${query}%`];
  const [clientes] = await dbC.query(sql, values);

  // Introducimos un retardo artificial
  // await new Promise(resolve => setTimeout(resolve, 2000))

  return clientes;
}

// API

export async function obtenerProductosAPI(query) {
  const response = await fetch("http://localhost:3001/productos");
  const productos = await response.json();

  // Introducimos un retardo artificial
  // await new Promise(resolve => setTimeout(resolve, 2000))

  return productos.filter((a) => a.nombre.toLowerCase().includes(query));
}

export async function obtenerProductoAPI(id) {
  const response = await fetch("http://localhost:3001/productos/" + id);
  if (!response.ok) return null;
  const producto = await response.json();

  // Introducimos un retardo artificial
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return producto;
}

export async function obtenerClientesAPI(query) {
  const response = await fetch("http://localhost:3001/clientes");
  const clientes = await response.json();

  // Introducimos un retardo artificial
  // await new Promise(resolve => setTimeout(resolve, 2000))

  return clientes.filter((a) => a.nombre.toLowerCase().includes(query));
}

export async function obtenerClienteAPI(id) {
  const response = await fetch("http://localhost:3001/clientes/" + id);
  if (!response.ok) return null;
  const cliente = await response.json();

  // Introducimos un retardo artificial
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return cliente;
}
