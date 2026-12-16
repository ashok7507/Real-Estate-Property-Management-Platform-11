
package com.example.springbackend.model;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import javax.persistence.*;

import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "properties")
@Getter
@Setter
public class Property {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "property_type")
    private String propertyType;

    private String location;

    private BigDecimal price;

    private Integer bedrooms;

    private Integer bathrooms;

    private String status;

    @ManyToOne
    @JoinColumn(name = "owner_id")
    private Owner owner;

    @Column(name = "created_at", insertable = false, updatable = false)
    private LocalDateTime createdAt;
}
