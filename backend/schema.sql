CREATE DATABASE IF NOT EXISTS agenda;
USE agenda;

CREATE TABLE contatos (
  id_contato INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  sobrenome VARCHAR(100)
);

CREATE TABLE telefones (
  id_telefone INT AUTO_INCREMENT PRIMARY KEY,
  id_contato INT NOT NULL,
  numero VARCHAR(30) NOT NULL,
  FOREIGN KEY (id_contato) REFERENCES contatos(id_contato) ON DELETE CASCADE
);