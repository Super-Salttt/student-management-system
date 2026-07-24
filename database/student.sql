DROP DATABASE IF EXISTS student_db;

CREATE DATABASE student_db;

USE student_db;

CREATE TABLE students (

    id INT AUTO_INCREMENT PRIMARY KEY,

    npm VARCHAR(20) NOT NULL UNIQUE,

    nama VARCHAR(100) NOT NULL,

    jurusan VARCHAR(100) NOT NULL,

    semester INT NOT NULL,

    email VARCHAR(100),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ON UPDATE CURRENT_TIMESTAMP

);

INSERT INTO students
(npm,nama,jurusan,semester,email)

VALUES

('230001',
'Gufron al Bantani',
'filsaat',
4,
'gufron@gmail.com'),

('230002',
'Gus Samsudin',
'Teologi',
2,
'gus@gmail.com'),

('230003',
'Dimas Kanjeng Taat Pribadi',
'Ekonomi',
6,
'dimas@gmail.com');
