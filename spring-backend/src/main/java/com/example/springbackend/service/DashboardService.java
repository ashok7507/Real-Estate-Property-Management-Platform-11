package com.example.springbackend.service;

import java.math.BigDecimal;

import org.springframework.stereotype.Service;

import com.example.springbackend.dto.DashboardStats;
import com.example.springbackend.repository.OwnerRepository;
import com.example.springbackend.repository.PropertyRepository;

@Service
public class DashboardService {

    private final OwnerRepository ownerRepository;
    private final PropertyRepository propertyRepository;

    public DashboardService(
            OwnerRepository ownerRepository,
            PropertyRepository propertyRepository) {
        this.ownerRepository = ownerRepository;
        this.propertyRepository = propertyRepository;
    }

    public DashboardStats getDashboardStats() {

        DashboardStats stats = new DashboardStats();

        stats.setTotalOwners(ownerRepository.count());
        stats.setTotalProperties(propertyRepository.count());

        stats.setAvailableProperties(
                propertyRepository.countByStatus("AVAILABLE"));

        stats.setRentedProperties(
                propertyRepository.countByStatus("RENTED"));

        BigDecimal totalValue =
                propertyRepository.getTotalPropertyValue();

        stats.setTotalPropertyValue(
                totalValue != null ? totalValue : BigDecimal.ZERO);

        return stats;
    }
}
