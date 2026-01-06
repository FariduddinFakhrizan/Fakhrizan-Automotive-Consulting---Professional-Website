-- Fakhrizan Automotive Consulting Database Schema
-- Run this script in phpMyAdmin or MySQL CLI

-- Create database
CREATE DATABASE IF NOT EXISTS fakhrizan_automotive;
USE fakhrizan_automotive;

-- Drop tables if they exist (for clean setup)
DROP TABLE IF EXISTS consultations;
DROP TABLE IF EXISTS certifications;

-- Consultations table for contact form submissions
CREATE TABLE consultations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client_name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    car_make VARCHAR(100),
    car_model VARCHAR(100),
    service_type VARCHAR(100) NOT NULL,
    message TEXT,
    status ENUM('pending', 'contacted', 'completed') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Certifications table
CREATE TABLE certifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cert_name VARCHAR(255) NOT NULL,
    year INT,
    issuing_body VARCHAR(255),
    level VARCHAR(100)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Seed certification data
INSERT INTO certifications (cert_name, year, issuing_body, level) VALUES
('Proton P-STEP', 1996, 'Proton', 'Level 1'),
('Proton P-STEP', 2000, 'Proton', 'Intermediate'),
('Proton P-STEP', 2005, 'Proton', 'Advance'),
('National ICC Convention Winner', 2010, 'MPC (Malaysia Productivity Corporation)', 'National Winner'),
('Akademi Saga', 1996, 'EON', 'Certified Technician');

-- Create index for faster queries
CREATE INDEX idx_consultations_status ON consultations(status);
CREATE INDEX idx_consultations_created ON consultations(created_at);

-- Verify tables created
SHOW TABLES;
SELECT * FROM certifications;
