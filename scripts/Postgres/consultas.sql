-- TOP 10 FILMES COM MAIOR MÉDIA DE AVALIAÇÃO
SELECT 
    f.filme_id,
    f.titulo,
    f.ano_lancamento,
    ROUND(AVG(a.nota), 2) AS media_avaliacao,
    COUNT(a.avaliacao_id) AS total_avaliacoes
FROM filme f
INNER JOIN avaliacao a ON f.filme_id = a.filme_id
GROUP BY f.filme_id, f.titulo, f.ano_lancamento
HAVING COUNT(a.avaliacao_id) >= 1
ORDER BY media_avaliacao DESC
LIMIT 10;

--  FILMES POR GÊNERO COM CONTAGEM
SELECT 
    g.nome AS genero,
    COUNT(DISTINCT fg.filme_id) AS total_filmes
FROM genero g
LEFT JOIN filme_genero fg ON g.genero_id = fg.genero_id
GROUP BY g.genero_id, g.nome
ORDER BY total_filmes DESC;

--  DIRETORES COM MAIS FILMES
SELECT 
    d.diretor_id,
    d.nome AS diretor,
    d.nacionalidade,
    COUNT(f.filme_id) AS total_filmes
FROM diretor d
LEFT JOIN filme f ON d.diretor_id = f.diretor_id
GROUP BY d.diretor_id, d.nome, d.nacionalidade
ORDER BY total_filmes DESC;

-- USUÁRIOS MAIS ATIVOS (MAIS AVALIAÇÕES)

SELECT 
    u.usuario_id,
    u.nome AS usuario,
    u.email,
    COUNT(a.avaliacao_id) AS total_avaliacoes,
    ROUND(AVG(a.nota), 2) AS media_notas_dadas
FROM usuario u
INNER JOIN avaliacao a ON u.usuario_id = a.usuario_id
GROUP BY u.usuario_id, u.nome, u.email
ORDER BY total_avaliacoes DESC
LIMIT 10;

--  FILMES LANÇADOS ENTRE 2000 E 2020 COM MÉDIA DE AVALIAÇÃO
SELECT 
    f.filme_id,
    f.titulo,
    f.ano_lancamento,
    d.nome AS diretor,
    ROUND(AVG(a.nota), 2) AS media_avaliacao,
    COUNT(a.avaliacao_id) AS total_avaliacoes
FROM filme f
INNER JOIN diretor d ON f.diretor_id = d.diretor_id
LEFT JOIN avaliacao a ON f.filme_id = a.filme_id
WHERE f.ano_lancamento BETWEEN 2000 AND 2020
GROUP BY f.filme_id, f.titulo, f.ano_lancamento, d.nome
ORDER BY media_avaliacao DESC NULLS LAST;

-- LISTAS COM MAIS FILMES
SELECT 
    l.lista_id,
    l.titulo AS lista,
    u.nome AS criador,
    COUNT(fl.filme_id) AS total_filmes
FROM lista l
INNER JOIN usuario u ON l.usuario_id = u.usuario_id
LEFT JOIN filme_lista fl ON l.lista_id = fl.lista_id
GROUP BY l.lista_id, l.titulo, u.nome
ORDER BY total_filmes DESC
LIMIT 10;

-- FILMES DE AÇÃO COM MÉDIA DE AVALIAÇÃO SUPERIOR A 8.0

SELECT 
    f.filme_id,
    f.titulo,
    f.ano_lancamento,
    ROUND(AVG(a.nota), 2) AS media_avaliacao,
    COUNT(a.avaliacao_id) AS total_avaliacoes
FROM filme f
INNER JOIN filme_genero fg ON f.filme_id = fg.filme_id
INNER JOIN genero g ON fg.genero_id = g.genero_id
INNER JOIN avaliacao a ON f.filme_id = a.filme_id
WHERE g.nome = 'Ação'
GROUP BY f.filme_id, f.titulo, f.ano_lancamento
HAVING AVG(a.nota) > 8.0
ORDER BY media_avaliacao DESC;

--  ATORES QUE PARTICIPARAM DE MAIS FILMES
SELECT 
    at.ator_id,
    at.nome AS ator,
    COUNT(fa.filme_id) AS total_filmes
FROM ator at
LEFT JOIN filme_ator fa ON at.ator_id = fa.ator_id
GROUP BY at.ator_id, at.nome
HAVING COUNT(fa.filme_id) > 0
ORDER BY total_filmes DESC
LIMIT 10;

--  FILMES COM MAIS DE 5 AVALIAÇÕES E MÉDIA SUPERIOR A 8.5
SELECT 
    f.filme_id,
    f.titulo,
    f.ano_lancamento,
    d.nome AS diretor,
    ROUND(AVG(a.nota), 2) AS media_avaliacao,
    COUNT(a.avaliacao_id) AS total_avaliacoes
FROM filme f
INNER JOIN diretor d ON f.diretor_id = d.diretor_id
INNER JOIN avaliacao a ON f.filme_id = a.filme_id
GROUP BY f.filme_id, f.titulo, f.ano_lancamento, d.nome
HAVING COUNT(a.avaliacao_id) > 5 AND AVG(a.nota) > 8.5
ORDER BY media_avaliacao DESC;

--  DISTRIBUIÇÃO DE AVALIAÇÕES POR NOTA
SELECT 
    nota,
    COUNT(*) AS quantidade
FROM avaliacao
GROUP BY nota
ORDER BY nota DESC;

-- FILMES POR DÉCADA COM MÉDIA DE AVALIAÇÃO
SELECT 
    (f.ano_lancamento / 10) * 10 AS decada,
    COUNT(DISTINCT f.filme_id) AS total_filmes,
    ROUND(AVG(media_filme.media), 2) AS media_geral_avaliacao
FROM filme f
LEFT JOIN (
    SELECT 
        filme_id,
        AVG(nota) AS media
    FROM avaliacao
    GROUP BY filme_id
) media_filme ON f.filme_id = media_filme.filme_id
GROUP BY (f.ano_lancamento / 10) * 10
ORDER BY decada DESC;

-- FILMES COM TODOS OS GÊNEROS ASSOCIADOS
SELECT 
    f.filme_id,
    f.titulo,
    STRING_AGG(g.nome, ', ' ORDER BY g.nome) AS generos
FROM filme f
INNER JOIN filme_genero fg ON f.filme_id = fg.filme_id
INNER JOIN genero g ON fg.genero_id = g.genero_id
GROUP BY f.filme_id, f.titulo
ORDER BY f.titulo;

-- USUÁRIOS E SUAS LISTAS DE FILMES
SELECT 
    u.usuario_id,
    u.nome AS usuario,
    COUNT(DISTINCT l.lista_id) AS total_listas,
    COUNT(fl.filme_id) AS total_filmes_em_listas
FROM usuario u
LEFT JOIN lista l ON u.usuario_id = l.usuario_id
LEFT JOIN filme_lista fl ON l.lista_id = fl.lista_id
GROUP BY u.usuario_id, u.nome
ORDER BY total_listas DESC;

-- FILMES MAIS RECENTES COM AVALIAÇÕES
SELECT 
    f.filme_id,
    f.titulo,
    f.ano_lancamento,
    ROUND(AVG(a.nota), 2) AS media_avaliacao,
    COUNT(a.avaliacao_id) AS total_avaliacoes
FROM filme f
LEFT JOIN avaliacao a ON f.filme_id = a.filme_id
WHERE f.ano_lancamento >= 2010
GROUP BY f.filme_id, f.titulo, f.ano_lancamento
ORDER BY f.ano_lancamento DESC, media_avaliacao DESC NULLS LAST
LIMIT 20;

-- COMPARAÇÃO: FILMES COM E SEM AVALIAÇÕES
SELECT 
    COUNT(DISTINCT f.filme_id) AS total_filmes,
    COUNT(DISTINCT CASE WHEN a.avaliacao_id IS NOT NULL THEN f.filme_id END) AS filmes_com_avaliacao,
    COUNT(DISTINCT CASE WHEN a.avaliacao_id IS NULL THEN f.filme_id END) AS filmes_sem_avaliacao,
    COUNT(a.avaliacao_id) AS total_avaliacoes,
    ROUND(AVG(a.nota), 2) AS media_geral_notas
FROM filme f
LEFT JOIN avaliacao a ON f.filme_id = a.filme_id;

-- MÉDIA DE AVALIAÇÃO DE CADA FILME
SELECT 
    f.filme_id,
    f.titulo,
    f.ano_lancamento,
    ROUND(AVG(a.nota), 2) AS media_avaliacao,
    COUNT(a.avaliacao_id) AS total_avaliacoes
FROM filme f
LEFT JOIN avaliacao a ON f.filme_id = a.filme_id
GROUP BY f.filme_id, f.titulo, f.ano_lancamento
ORDER BY media_avaliacao DESC NULLS LAST;

