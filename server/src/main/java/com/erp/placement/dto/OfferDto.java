package com.erp.placement.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class OfferDto {
    private Long id;
    private String organisation;
    private String title;
    private String minGrade;
    private String domain;
    private String specialisation;
}
