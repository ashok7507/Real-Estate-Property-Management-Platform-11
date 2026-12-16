
package com.example.springbackend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.springbackend.model.Property;

@Repository
public interface PropertyRepository
        extends JpaRepository<Property, Long> {

    List<Property> findByOwnerId(Long ownerId);

}
