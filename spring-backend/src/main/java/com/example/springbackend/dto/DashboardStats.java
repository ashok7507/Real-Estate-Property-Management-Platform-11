package com.example.springbackend.dto;

import java.math.BigDecimal;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class DashboardStats {

    private long totalOwners;
    private long totalProperties;
    private long availableProperties;
    private long rentedProperties;
    private BigDecimal totalPropertyValue;

}
