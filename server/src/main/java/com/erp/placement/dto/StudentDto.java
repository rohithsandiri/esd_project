package com.erp.placement.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class StudentDto {
    private Long id;
    private String name;
    private String grade;
    private Double cgpa;
    private String domain;
    private String specialisation;
    private boolean applied;
    private String status; // Can be null, 'SELECTED', or 'REJECTED'
}
