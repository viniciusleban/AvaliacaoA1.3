-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Tempo de geração: 26/11/2025 às 01:53
-- Versão do servidor: 10.4.32-MariaDB
-- Versão do PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Banco de dados: `banco`
--

-- --------------------------------------------------------

--
-- Estrutura para tabela `mensagens`
--

CREATE TABLE `mensagens` (
  `codigo` int(5) NOT NULL,
  `data_lcto` date NOT NULL DEFAULT current_timestamp(),
  `nome` varchar(40) NOT NULL,
  `email` varchar(80) NOT NULL,
  `mensagem` varchar(2048) NOT NULL,
  `status` int(1) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Despejando dados para a tabela `mensagens`
--

INSERT INTO `mensagens` (`codigo`, `data_lcto`, `nome`, `email`, `mensagem`, `status`) VALUES
(1, '2025-11-25', 'Vinicius Leban', 'vinicius.leban@hotmail.com', 'Gostaria de saber se atendem em Coronel Freitas', 0),
(25, '2025-11-25', 'Pedro Thomas', 'pedrothomas@gmail.com', 'Realizam serviços de remoção de pintura?', 0),
(26, '2025-11-25', 'Walter Clar', 'walterchape@gmail.com', 'Ola, trabalham com pintura de hangares?', 0),
(28, '2025-11-25', 'Rafaeli Pinheiro', 'teste@gmail.com', 'Atendem em guatambu?', 1);

-- --------------------------------------------------------

--
-- Estrutura para tabela `orcamentos`
--

CREATE TABLE `orcamentos` (
  `codigo` int(5) NOT NULL,
  `data_lcto` date NOT NULL DEFAULT current_timestamp(),
  `servico` int(1) NOT NULL,
  `nome` varchar(40) NOT NULL,
  `email` varchar(80) NOT NULL,
  `telefone` varchar(15) NOT NULL,
  `endereco` varchar(120) NOT NULL,
  `cidade` varchar(20) NOT NULL,
  `uf` varchar(2) NOT NULL,
  `data_servico` date NOT NULL,
  `observacoes` varchar(512) NOT NULL,
  `status` int(1) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Despejando dados para a tabela `orcamentos`
--

INSERT INTO `orcamentos` (`codigo`, `data_lcto`, `servico`, `nome`, `email`, `telefone`, `endereco`, `cidade`, `uf`, `data_servico`, `observacoes`, `status`) VALUES
(1, '2025-11-25', 1, 'Vinicius Leban', 'vinicius.leban@hotmail.com', '(49) 99812-9988', 'Ac. Plinio Arlindo de Nês, 4303', 'Chapecó', 'SC', '2025-12-06', 'Toda a parte de fora da casa', 0),
(10, '2025-11-25', 3, 'Gabriel Sartori', 'gabrielsartori@gmail.com', '49 99856-6652', 'Rua Adolfo Konder, 455 E', 'Xaxim', 'SC', '2026-01-25', 'Sâo duas casas no terreno vai ser só a parte de fora delas.', 0),
(12, '2025-11-25', 1, 'Rafaeli PInheiro', 'rafaelipinheiro@gmail.com', '49 99999-8888', 'Av. Nereu Ramos, 343 E', 'Chaopecó', 'SC', '2026-01-11', '', 1);

--
-- Índices para tabelas despejadas
--

--
-- Índices de tabela `mensagens`
--
ALTER TABLE `mensagens`
  ADD PRIMARY KEY (`codigo`);

--
-- Índices de tabela `orcamentos`
--
ALTER TABLE `orcamentos`
  ADD PRIMARY KEY (`codigo`);

--
-- AUTO_INCREMENT para tabelas despejadas
--

--
-- AUTO_INCREMENT de tabela `mensagens`
--
ALTER TABLE `mensagens`
  MODIFY `codigo` int(5) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=29;

--
-- AUTO_INCREMENT de tabela `orcamentos`
--
ALTER TABLE `orcamentos`
  MODIFY `codigo` int(5) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
