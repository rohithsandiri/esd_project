package com.erp.placement.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.math.BigDecimal;

@Entity
@Table(name = "placement")
@Getter
@Setter
public class Placement {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "placement_id")
    private Long id;

    @ManyToOne(optional = false)
    @JoinColumn(name = "organisation_id")
    private Organisation organisation;

    @Column(name = "profile", nullable = false)
    private String profile;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "minimum_grade", precision = 3, scale = 2)
    private BigDecimal minimumGrade;

    @Column(name = "capacity", nullable = false)
    private Integer capacity;
}
