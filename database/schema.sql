

CREATE TABLE animal (
    id_animal INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    especie VARCHAR(50) NOT NULL,
    raca VARCHAR(80),
    sexo VARCHAR(20),
    idade_aproximada VARCHAR(30),
    data_resgate DATE,
    porte VARCHAR(30),
    status VARCHAR(30) NOT NULL DEFAULT 'Disponível',
    descricao TEXT
);

CREATE TABLE voluntario (
    id_voluntario INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(120) NOT NULL,
    telefone VARCHAR(20),
    email VARCHAR(120) UNIQUE,
    data_cadastro DATE NOT NULL DEFAULT (CURRENT_DATE)
);

CREATE TABLE adotante (
    id_adotante INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(120) NOT NULL,
    telefone VARCHAR(20) NOT NULL,
    email VARCHAR(120) UNIQUE,
    endereco VARCHAR(200)
);


CREATE TABLE adocao (
    id_adocao INT AUTO_INCREMENT PRIMARY KEY,
    id_animal INT NOT NULL UNIQUE,
    id_adotante INT NOT NULL,
    data_adocao DATE NOT NULL,
    observacoes TEXT,
    CONSTRAINT fk_adocao_animal
        FOREIGN KEY (id_animal)
        REFERENCES animal(id_animal),
    CONSTRAINT fk_adocao_adotante
        FOREIGN KEY (id_adotante)
        REFERENCES adotante(id_adotante)
);


CREATE TABLE doador (
    id_doador INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(120) NOT NULL,
    telefone VARCHAR(20),
    email VARCHAR(120) UNIQUE
);


CREATE TABLE doacao (
    id_doacao INT AUTO_INCREMENT PRIMARY KEY,
    id_doador INT NOT NULL,
    valor DECIMAL(10,2) NOT NULL,
    data_doacao DATE NOT NULL,
    forma_pagamento VARCHAR(40),
    observacoes TEXT,
    CONSTRAINT chk_doacao_valor
        CHECK (valor > 0),
    CONSTRAINT fk_doacao_doador
        FOREIGN KEY (id_doador)
        REFERENCES doador(id_doador)
);


CREATE TABLE despesa (
    id_despesa INT AUTO_INCREMENT PRIMARY KEY,
    id_animal INT,
    descricao VARCHAR(200) NOT NULL,
    categoria VARCHAR(80) NOT NULL,
    valor DECIMAL(10,2) NOT NULL,
    data_despesa DATE NOT NULL,
    CONSTRAINT chk_despesa_valor
        CHECK (valor > 0),
    CONSTRAINT fk_despesa_animal
        FOREIGN KEY (id_animal)
        REFERENCES animal(id_animal)
        ON DELETE SET NULL
);

CREATE TABLE cuidado_animal (
    id_cuidado INT AUTO_INCREMENT PRIMARY KEY,
    id_animal INT NOT NULL,
    id_voluntario INT,
    tipo_cuidado VARCHAR(80) NOT NULL,
    descricao TEXT NOT NULL,
    data_cuidado DATE NOT NULL,
    proxima_data DATE,
    CONSTRAINT fk_cuidado_animal
        FOREIGN KEY (id_animal)
        REFERENCES animal(id_animal),
    CONSTRAINT fk_cuidado_voluntario
        FOREIGN KEY (id_voluntario)
        REFERENCES voluntario(id_voluntario)
        ON DELETE SET NULL
);
