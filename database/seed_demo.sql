SET NAMES utf8mb4;
-- ============================================================
-- DADOS DE DEMONSTRAÇÃO (opcional)
-- Rode DEPOIS do script_inicial.sql, apenas em ambiente local/demo.
-- Logins criados (senha de todos: senha123):
--   demo.admin     -> Administrador
--   demo.medico    -> Profissional
--   demo.recepcao  -> Recepcionista
-- Contas "demo.*" não podem excluir registros nem alterar usuários (modo demonstração).
-- Troque as senhas antes de usar em produção.
-- ============================================================

INSERT INTO unidade_saude (nome_unidade, endereco, telefone, email) VALUES
  ('UBS Centro', 'Rua da Aurora, 100 - Recife/PE', '(81) 3333-1000', 'centro@ubs.exemplo'),
  ('UBS Boa Viagem', 'Av. Conselheiro Aguiar, 500 - Recife/PE', '(81) 3333-2000', 'boaviagem@ubs.exemplo');

INSERT INTO profissional (nome_completo, cpf, especialidade, email, telefone, status) VALUES
  ('Roberto Almeida', '123.456.789-09', 'Clínico Geral', 'roberto@clinica.exemplo', '(81)99999-1001', 'Ativo'),
  ('Fernanda Lima', '987.654.321-00', 'Pediatria', 'fernanda@clinica.exemplo', '(81)99999-1002', 'Ativo');

INSERT INTO profissional_unidade (id_profissional, id_unidade) VALUES (1, 1), (2, 1), (2, 2);

INSERT INTO usuario (nome_usuario, senha, papel, id_profissional) VALUES
  ('demo.admin',    '$2b$10$m096xlOpZZ9h8PWVm3rjr.z7dIyHCrnI/Xek3Ud7NBcb1ijaDkTye', 'Administrador', NULL),
  ('demo.medico',   '$2b$10$m096xlOpZZ9h8PWVm3rjr.z7dIyHCrnI/Xek3Ud7NBcb1ijaDkTye', 'Profissional',  1),
  ('demo.recepcao', '$2b$10$m096xlOpZZ9h8PWVm3rjr.z7dIyHCrnI/Xek3Ud7NBcb1ijaDkTye', 'Recepcionista', NULL);

INSERT INTO paciente (nome_completo, cpf, data_nascimento, sexo, telefone, email, convenio, status) VALUES
  ('Maria Souza',     '456.123.789-55', '1985-03-12', 'Feminino',  '(81)98888-0001', 'maria@exemplo.com',  'SUS',      'Ativo'),
  ('João Pereira',    '321.654.987-91', '1972-11-30', 'Masculino', '(81)98888-0002', 'joao@exemplo.com',   'Unimed',   'Ativo'),
  ('Ana Beatriz Costa','741.852.963-55', '2015-07-08', 'Feminino',  '(81)98888-0003', 'ana@exemplo.com',    'SUS',      'Ativo'),
  ('Carlos Mendes',   '159.357.258-19', '1990-01-25', 'Masculino', '(81)98888-0004', 'carlos@exemplo.com', 'Amil',     'Ativo');

INSERT INTO agendamento (id_paciente, id_profissional, data_hora, status) VALUES
  (1, 1, DATE_ADD(CURDATE(), INTERVAL '1 09:00' DAY_MINUTE), 'Confirmado'),
  (2, 1, DATE_ADD(CURDATE(), INTERVAL '1 10:30' DAY_MINUTE), 'Pendente'),
  (3, 2, DATE_ADD(CURDATE(), INTERVAL '2 14:00' DAY_MINUTE), 'Confirmado'),
  (4, 1, DATE_SUB(CURDATE(), INTERVAL 3 DAY) + INTERVAL 8 HOUR, 'Cancelado');

INSERT INTO atendimento (id_paciente, id_profissional, tipo_atendimento, data_atendimento, status, observacoes) VALUES
  (1, 1, 'Consulta', DATE_SUB(CURDATE(), INTERVAL 2 DAY) + INTERVAL 9 HOUR,  'Realizado', 'Paciente com quadro gripal leve.'),
  (2, 1, 'Retorno',  DATE_SUB(CURDATE(), INTERVAL 1 DAY) + INTERVAL 11 HOUR, 'Realizado', 'Retorno para avaliação de exames.'),
  (3, 2, 'Consulta', CURDATE() + INTERVAL 8 HOUR,                            'Em Andamento', 'Consulta de rotina pediátrica.');

INSERT INTO evolucao_medica (id_paciente, id_profissional, id_atendimento, observacoes) VALUES
  (1, 1, 1, 'Febre baixa e tosse seca. Prescrito repouso e hidratação.'),
  (2, 1, 2, 'Exames dentro da normalidade. Alta do acompanhamento.');

INSERT INTO fila_espera (id_paciente, id_profissional, prioridade, status, canal_notificacao) VALUES
  (4, 1, 'Normal',  'Aguardando', 'WhatsApp'),
  (2, 2, 'Urgente', 'Aguardando', 'SMS');
