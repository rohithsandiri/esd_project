package com.erp.placement.domain;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Student {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String rollNumber;

    @Column(nullable = false)
    private String name;

    private String grade;       // e.g., A, B, C
    private Double cgpa;        // e.g., 8.5
    private String domain;      // e.g., CSE
    private String specialisation; // e.g., AI
    
    // Explicit getters to ensure compatibility
    public Long getId() {
        return id;
    }
    
    public String getName() {
        return name;
    }
    
    public String getGrade() {
        return grade;
    }
    
    public Double getCgpa() {
        return cgpa;
    }
    
    public String getDomain() {
        return domain;
    }
    
    public String getSpecialisation() {
        return specialisation;
    }
}
