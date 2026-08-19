-- ============================================
-- Script de criação do banco de dados
-- Sistema de Gerenciamento de Chamados Técnicos
-- ============================================

CREATE DATABASE IF NOT EXISTS chamados_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE chamados_db;

CREATE TABLE IF NOT EXISTS chamados (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(150) NOT NULL,
  descricao TEXT NOT NULL,
  setor_solicitante VARCHAR(100) NOT NULL,
  prioridade ENUM('Baixa', 'Média', 'Alta') NOT NULL DEFAULT 'Baixa',
  status VARCHAR(50) NOT NULL DEFAULT 'Aberto',
  data_criacao DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Registros de exemplo (opcional, apenas para testes iniciais)
INSERT INTO chamados (titulo, descricao, setor_solicitante, prioridade, status)
VALUES
  ('Impressora não funciona', 'A impressora do setor financeiro não está imprimindo.', 'Financeiro', 'Média', 'Aberto'),
  ('Sem acesso ao sistema', 'Usuário não consegue acessar o sistema interno de vendas.', 'Comercial', 'Alta', 'Aberto');
