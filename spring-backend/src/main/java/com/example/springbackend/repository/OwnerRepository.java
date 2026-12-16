
package com.example.springbackend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.springbackend.model.Owner;

@Repository
public interface OwnerRepository extends JpaRepository<Owner, Long> {

}
