-- Disable foreign key checks and autocommit for clean import
SET FOREIGN_KEY_CHECKS = 0;
SET AUTOCOMMIT = 0;

DROP TABLE IF EXISTS Expenses;
DROP TABLE IF EXISTS Incomes;

CREATE TABLE `Expenses` (
  `expenseID` int(11) NOT NULL AUTO_INCREMENT UNIQUE,
  `expenseName` varchar(55) NOT NULL,
  `expenseAmount` decimal(10,2) NOT NULL,
  `expenseDate` date NOT NULL,
  `expenseCategory` varchar(55) NOT NULL,
  PRIMARY KEY(expenseID)
);

CREATE TABLE `Incomes` (
  `incomeID` int(11) NOT NULL AUTO_INCREMENT UNIQUE,
  `incomeAmount` decimal(10,2) NOT NULL,
  PRIMARY KEY(incomeID)
);

INSERT INTO `Incomes` (`incomeID`, `incomeAmount`) VALUES
(1, 2000.00);

INSERT INTO `Expenses` (`expenseID`, `expenseName`, `expenseAmount`, `expenseDate`, `expenseCategory`) VALUES
(1, 'Rent', 1300.00, '2026-12-01', 'Housing'),
(2, 'Electricity', 100.00, '2026-12-01', 'Utilities'),
(3, 'HEB', 200.01, '2026-12-02', 'Groceries'),
(4, 'Chipotle', 50.01, '2026-12-02', 'Restaurant'),
(5, 'Movie Tickets', 150.01, '2026-12-02', 'Entertainment'),
(6, 'Gas', 70.00, '2026-12-02', 'Transportation'),
(7, 'Levis', 50.00, '2026-12-02', 'Shopping'),
(8, 'Dentist', 150.00, '2026-12-02', 'Health'),
(9, 'Student Loans', 330.00, '2026-12-02', 'Financial'),
(10, 'Something else', 30.00, '2026-12-02', 'Other'),
(11, 'Rent', 1300.11, '2026-11-01', 'Housing'),
(12, 'Electricity', 100.11, '2026-11-01', 'Utilities'),
(13, 'Rent', 1300.10, '2026-10-01', 'Housing'),
(14, 'Electricity', 100.10, '2026-10-01', 'Utilities');

-- Re-enable foreign key checks and commit-
SET FOREIGN_KEY_CHECKS=1;
COMMIT;