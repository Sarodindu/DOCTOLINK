CREATE DATABASE healthsync;
USE healthsync;

-- Users table (single user for simplicity; extend for multiple users later)
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100),
  age INT,
  blood_group VARCHAR(5),
  allergies TEXT,
  phone VARCHAR(20)
);

INSERT INTO users (name, age, blood_group, allergies, phone) 
VALUES ('Rahul Sharma', 32, 'O+', 'None', '+91 98765 43210');

-- Prescriptions table
CREATE TABLE prescriptions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  date DATE,
  doctor VARCHAR(100),
  medicine VARCHAR(200),
  dosage TEXT
);

-- Beds table
CREATE TABLE beds (
  id INT PRIMARY KEY AUTO_INCREMENT,
  ward VARCHAR(50),
  bed_no VARCHAR(20),
  available BOOLEAN DEFAULT TRUE
);

INSERT INTO beds (ward, bed_no, available) VALUES
('General Ward', 'G-101', TRUE),
('General Ward', 'G-102', FALSE),
('ICU', 'ICU-01', TRUE),
('Private', 'P-205', TRUE);

-- Doctors table
CREATE TABLE doctors (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100),
  department VARCHAR(100),
  contact VARCHAR(100),
  phone VARCHAR(20)
);

INSERT INTO doctors (name, department, contact, phone) VALUES
('Dr. Aditya Sharma', 'General Medicine', 'aditya@healthsync.com', '+91 98765 43210'),
('Dr. Priya Mehta', 'Gastroenterology', 'priya@healthsync.com', '+91 99887 66554'),
('Dr. Rajiv Kumar', 'Pulmonology', 'rajiv@healthsync.com', '+91 91234 56789'),
('Dr. Neha Verma', 'Neurology', 'neha@healthsync.com', '+91 98765 12345');