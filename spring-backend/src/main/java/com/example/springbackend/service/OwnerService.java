
package com.example.springbackend.service;

import java.util.List;
import com.example.springbackend.model.Owner;

public interface OwnerService {

    List<Owner> findAll();

    Owner save(Owner owner);

    Owner findById(Long id);

    void delete(Long id);
}
