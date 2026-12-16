
package com.example.springbackend.service;

import java.util.List;
import com.example.springbackend.model.Property;

public interface PropertyService {

    List<Property> findAll();

    Property save(Property property);

    Property findById(Long id);

    List<Property> findByOwnerId(Long ownerId);

    void delete(Long id);
}
