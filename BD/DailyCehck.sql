DROP DATABASE IF EXISTS DailyCheck;

CREATE DATABASE DailyCheck;
USE DailyCheck;

CREATE TABLE tarefa(
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100),
    imagem VARCHAR(1500),
    dataInicio DATE,
    dataFim DATE,
    descricao VARCHAR(1000)
);