DELETE FROM avaliacao;
DELETE FROM filme_lista;
DELETE FROM filme_ator;
DELETE FROM filme_genero;
DELETE FROM lista;
DELETE FROM filme;
DELETE FROM usuario;
DELETE FROM ator;
DELETE FROM diretor;
DELETE FROM genero;

ALTER SEQUENCE ator_ator_id_seq RESTART WITH 1;
ALTER SEQUENCE diretor_diretor_id_seq_1 RESTART WITH 1;
ALTER SEQUENCE filme_filme_id_seq RESTART WITH 1;
ALTER SEQUENCE usuario_usuario_id_seq RESTART WITH 1;
ALTER SEQUENCE lista_lista_id_seq RESTART WITH 1;
ALTER SEQUENCE avaliacao_avaliacao_id_seq RESTART WITH 1;

