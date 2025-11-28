package com.erp.placement.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "placement_filter")
@Getter
@Setter
public class PlacementFilter {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    @JoinColumn(name = "placement_id")
    private Placement placement;

    @ManyToOne
    @JoinColumn(name = "specialisation")
    private Specialisation specialisation;

    @ManyToOne
    @JoinColumn(name = "domain")
    private Domain domain;
}
