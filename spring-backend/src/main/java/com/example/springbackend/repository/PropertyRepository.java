package com.example.springbackend.repository;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.example.springbackend.model.Property;

@Repository
public interface PropertyRepository
        extends JpaRepository<Property, Long> {

    List<Property> findByOwnerId(Long ownerId);

    long countByStatus(String status);

    @Query("SELECT COALESCE(SUM(p.price), 0) FROM Property p")
    BigDecimal getTotalPropertyValue();

}
