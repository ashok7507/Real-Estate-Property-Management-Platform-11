
package com.example.springbackend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.springbackend.model.Owner;
import com.example.springbackend.service.OwnerService;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/v1/owners")
public class OwnerController {

    @Autowired
    private OwnerService ownerService;

    // Get all owners
    @GetMapping
    public ResponseEntity<List<Owner>> getAllOwners() {
        return new ResponseEntity<>(
            ownerService.findAll(), HttpStatus.OK);
    }

    // Get owner by ID
    @GetMapping("/{id}")
    public ResponseEntity<Owner> getOwnerById(
            @PathVariable Long id) {

        Owner owner = ownerService.findById(id);

        if (owner == null) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }

        return new ResponseEntity<>(owner, HttpStatus.OK);
    }

    // Create owner
    @PostMapping
    public ResponseEntity<Owner> createOwner(
            @RequestBody Owner owner) {

        Owner savedOwner = ownerService.save(owner);

        return new ResponseEntity<>(
            savedOwner, HttpStatus.CREATED);
    }

    // Update owner
    @PutMapping("/{id}")
    public ResponseEntity<Owner> updateOwner(
            @PathVariable Long id,
            @RequestBody Owner owner) {

        Owner existingOwner = ownerService.findById(id);

        if (existingOwner == null) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }

        owner.setId(id);

        return new ResponseEntity<>(
            ownerService.save(owner), HttpStatus.OK);
    }

    // Delete owner
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteOwner(
            @PathVariable Long id) {

        Owner existingOwner = ownerService.findById(id);

        if (existingOwner == null) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }

        ownerService.delete(id);

        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
