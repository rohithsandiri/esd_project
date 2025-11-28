package com.erp.placement.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "specialisation")
@Getter
@Setter
public class Specialisation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "specialisation_id")
    private Long id;

    @Column(unique = true, nullable = false)
    private String code;

    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    private Integer years;

    @Column(name = "credits_required")
    private Integer creditsRequired;
}
