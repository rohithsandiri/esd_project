-- Organisations
INSERT INTO organisations (organisation_id, name) VALUES (1, 'Acme Corp');
INSERT INTO organisations (organisation_id, name) VALUES (2, 'Globex');

-- Offers
INSERT INTO placement_offer (id, organisation_id, title, domain, specialisation, min_grade, min_cgpa)
VALUES (1, 1, 'SDE Intern', 'CSE', 'AI', 'A', 8.5);
INSERT INTO placement_offer (id, organisation_id, title, domain, specialisation, min_grade, min_cgpa)
VALUES (2, 2, 'Data Analyst', 'CSE', 'DS', 'B', 8.0);

-- Students
INSERT INTO student (id, roll_number, name, grade, cgpa, domain, specialisation)
VALUES (101, 'CS21B001', 'Alice Kumar', 'A', 9.2, 'CSE', 'AI');
INSERT INTO student (id, roll_number, name, grade, cgpa, domain, specialisation)
VALUES (102, 'CS21B002', 'Bala Rao', 'B', 8.4, 'CSE', 'DS');
INSERT INTO student (id, roll_number, name, grade, cgpa, domain, specialisation)
VALUES (103, 'CS21B003', 'Chitra Iyer', 'C', 7.6, 'CSE', 'SE');

-- Applications
INSERT INTO placement_application (id, offer_id, student_id, status, created_at)
VALUES (1001, 1, 101, 'APPLIED', CURRENT_TIMESTAMP());
INSERT INTO placement_application (id, offer_id, student_id, status, created_at)
VALUES (1002, 2, 102, 'APPLIED', CURRENT_TIMESTAMP());
