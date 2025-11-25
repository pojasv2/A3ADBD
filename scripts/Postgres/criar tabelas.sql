
CREATE TABLE genero (
                genero_id INTEGER NOT NULL,
                nome VARCHAR(30) NOT NULL,
                CONSTRAINT genero_pk PRIMARY KEY (genero_id)
);


CREATE SEQUENCE ator_ator_id_seq;

CREATE TABLE ator (
                ator_id INTEGER NOT NULL DEFAULT nextval('ator_ator_id_seq'),
                nome VARCHAR(100) NOT NULL,
                data_nascimento DATE NOT NULL,
                CONSTRAINT ator_pk PRIMARY KEY (ator_id)
);


ALTER SEQUENCE ator_ator_id_seq OWNED BY ator.ator_id;

CREATE SEQUENCE diretor_diretor_id_seq_1;

CREATE TABLE diretor (
                diretor_id INTEGER NOT NULL DEFAULT nextval('diretor_diretor_id_seq_1'),
                nome VARCHAR(100) NOT NULL,
                nacionalidade VARCHAR(30) NOT NULL,
                data_nascimento DATE NOT NULL,
                CONSTRAINT diretor_pk PRIMARY KEY (diretor_id)
);


ALTER SEQUENCE diretor_diretor_id_seq_1 OWNED BY diretor.diretor_id;

CREATE SEQUENCE filme_filme_id_seq;

CREATE TABLE filme (
                filme_id INTEGER NOT NULL DEFAULT nextval('filme_filme_id_seq'),
                titulo VARCHAR NOT NULL,
                duracao_minutos INTEGER NOT NULL,
                ano_lancamento INTEGER NOT NULL,
                diretor_id INTEGER NOT NULL,
                CONSTRAINT filme_pk PRIMARY KEY (filme_id)
);


ALTER SEQUENCE filme_filme_id_seq OWNED BY filme.filme_id;

CREATE TABLE filme_ator (
                filme_id INTEGER NOT NULL,
                ator_id INTEGER NOT NULL,
                CONSTRAINT filme_ator_pk PRIMARY KEY (filme_id, ator_id)
);


CREATE TABLE filme_genero (
                filme_id INTEGER NOT NULL,
                genero_id INTEGER NOT NULL,
                CONSTRAINT filme_genero_pk PRIMARY KEY (filme_id, genero_id)
);


CREATE SEQUENCE usuario_usuario_id_seq;

CREATE TABLE usuario (
                usuario_id INTEGER NOT NULL DEFAULT nextval('usuario_usuario_id_seq'),
                nome VARCHAR(100) NOT NULL,
                email VARCHAR(255) NOT NULL,
                telefone VARCHAR(20) NOT NULL,
                data_nascimento DATE NOT NULL,
                CONSTRAINT usuario_pk PRIMARY KEY (usuario_id)
);


ALTER SEQUENCE usuario_usuario_id_seq OWNED BY usuario.usuario_id;

CREATE UNIQUE INDEX usuario_email_unique
 ON usuario
 ( email );

CREATE SEQUENCE lista_lista_id_seq;

CREATE TABLE lista (
                lista_id INTEGER NOT NULL DEFAULT nextval('lista_lista_id_seq'),
                titulo VARCHAR(50) NOT NULL,
                descricao VARCHAR(1000),
                data_criacao DATE NOT NULL,
                usuario_id INTEGER NOT NULL,
                CONSTRAINT lista_pk PRIMARY KEY (lista_id)
);


ALTER SEQUENCE lista_lista_id_seq OWNED BY lista.lista_id;

CREATE TABLE filme_lista (
                lista_id INTEGER NOT NULL,
                filme_id INTEGER NOT NULL,
                CONSTRAINT filme_lista_pk PRIMARY KEY (lista_id, filme_id)
);


CREATE SEQUENCE avaliacao_avaliacao_id_seq;

CREATE TABLE avaliacao (
                avaliacao_id INTEGER NOT NULL DEFAULT nextval('avaliacao_avaliacao_id_seq'),
                nota NUMERIC(3,1) NOT NULL,
                data_avaliacao DATE NOT NULL,
                comentario VARCHAR(1000),
                usuario_id INTEGER NOT NULL,
                filme_id INTEGER NOT NULL,
                CONSTRAINT avaliacao_pk PRIMARY KEY (avaliacao_id),
                CONSTRAINT avaliacao_nota_check CHECK (nota >= 0.0 AND nota <= 10.0)
);


ALTER SEQUENCE avaliacao_avaliacao_id_seq OWNED BY avaliacao.avaliacao_id;

ALTER TABLE filme_genero ADD CONSTRAINT genero_filme_genero_fk
FOREIGN KEY (genero_id)
REFERENCES genero (genero_id)
ON DELETE NO ACTION
ON UPDATE NO ACTION
NOT DEFERRABLE;

ALTER TABLE filme_ator ADD CONSTRAINT ator_filme_ator_fk
FOREIGN KEY (ator_id)
REFERENCES ator (ator_id)
ON DELETE NO ACTION
ON UPDATE NO ACTION
NOT DEFERRABLE;

ALTER TABLE filme ADD CONSTRAINT diretor_filme_fk
FOREIGN KEY (diretor_id)
REFERENCES diretor (diretor_id)
ON DELETE NO ACTION
ON UPDATE NO ACTION
NOT DEFERRABLE;

ALTER TABLE filme_genero ADD CONSTRAINT filme_filme_genero_fk
FOREIGN KEY (filme_id)
REFERENCES filme (filme_id)
ON DELETE NO ACTION
ON UPDATE NO ACTION
NOT DEFERRABLE;

ALTER TABLE filme_ator ADD CONSTRAINT filme_ator_filme_fk
FOREIGN KEY (filme_id)
REFERENCES filme (filme_id)
ON DELETE NO ACTION
ON UPDATE NO ACTION
NOT DEFERRABLE;

ALTER TABLE avaliacao ADD CONSTRAINT filme_avaliacao_fk
FOREIGN KEY (filme_id)
REFERENCES filme (filme_id)
ON DELETE NO ACTION
ON UPDATE NO ACTION
NOT DEFERRABLE;

ALTER TABLE filme_lista ADD CONSTRAINT filme_lista_filme_fk
FOREIGN KEY (filme_id)
REFERENCES filme (filme_id)
ON DELETE NO ACTION
ON UPDATE NO ACTION
NOT DEFERRABLE;

ALTER TABLE avaliacao ADD CONSTRAINT usuario_avaliacao_fk
FOREIGN KEY (usuario_id)
REFERENCES usuario (usuario_id)
ON DELETE NO ACTION
ON UPDATE NO ACTION
NOT DEFERRABLE;

ALTER TABLE lista ADD CONSTRAINT usuario_lista_fk
FOREIGN KEY (usuario_id)
REFERENCES usuario (usuario_id)
ON DELETE NO ACTION
ON UPDATE NO ACTION
NOT DEFERRABLE;

ALTER TABLE filme_lista ADD CONSTRAINT lista_filme_lista_fk
FOREIGN KEY (lista_id)
REFERENCES lista (lista_id)
ON DELETE NO ACTION
ON UPDATE NO ACTION
NOT DEFERRABLE;
