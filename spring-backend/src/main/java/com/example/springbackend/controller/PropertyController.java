
package com.example.springbackend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.springbackend.model.Property;
import com.example.springbackend.service.PropertyService;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/v1/properties")
public class PropertyController {

    @Autowired
    private PropertyService propertyService;

    // Get all properties
    @GetMapping
    public ResponseEntity<List<Property>> getAllProperties() {
        return ResponseEntity.ok(propertyService.findAll());
    }

    // Get property by ID
    @GetMapping("/{id}")
    public ResponseEntity<Property> getPropertyById(
            @PathVariable Long id) {

        Property property = propertyService.findById(id);

        if (property == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(property);
    }

    // Get properties by owner ID
    @GetMapping("/owner/{ownerId}")
    public ResponseEntity<List<Property>> getByOwnerId(
            @PathVariable Long ownerId) {

        return ResponseEntity.ok(
            propertyService.findByOwnerId(ownerId));
    }

    // Create property
    @PostMapping
    public ResponseEntity<Property> createProperty(
            @RequestBody Property property) {

        Property savedProperty = propertyService.save(property);

        return new ResponseEntity<>(
            savedProperty, HttpStatus.CREATED);
    }

    // Update property
    @PutMapping("/{id}")
    public ResponseEntity<Property> updateProperty(
            @PathVariable Long id,
            @RequestBody Property property) {

        Property existing = propertyService.findById(id);

        if (existing == null) {
            return ResponseEntity.notFound().build();
        }

        property.setId(id);

        return ResponseEntity.ok(
            propertyService.save(property));
    }

    // Delete property
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProperty(
            @PathVariable Long id) {

        Property existing = propertyService.findById(id);

        if (existing == null) {
            return ResponseEntity.notFound().build();
        }

        propertyService.delete(id);

        return ResponseEntity.noContent().build();
    }
}
