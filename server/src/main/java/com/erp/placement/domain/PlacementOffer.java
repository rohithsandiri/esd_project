package com.erp.placement.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter
public class PlacementOffer {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    private Organisation organisation;

    @Column(nullable = false)
    private String title;

    private String domain;           // e.g., CSE
    private String specialisation;   // e.g., AI, DS
    private String minGrade;         // e.g., A, B
    private Double minCgpa;          // e.g., 8.0

    // Explicit getters to ensure availability even without Lombok processing
    public Organisation getOrganisation() {
        return organisation;
    }
    
    public String getTitle() {
        return title;
    }
    
    public String getMinGrade() {
        return minGrade;
    }
    
    public String getDomain() {
        return domain;
    }
    
    public String getSpecialisation() {
        return specialisation;
    }
    
    public Double getMinCgpa() {
        return minCgpa;
    }
}
