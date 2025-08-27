package com.tenniscourtbooking.model;

import javax.persistence.*;
import java.util.UUID;

@Entity
@Table(name = "rackets")
public class Racket {
    @Id
    @GeneratedValue
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false)
    private String brand;

    @Column(nullable = false)
    private String model;

    private Integer weightGrams;

    private Integer headSizeSqIn;

    // Constructors
    public Racket() {}

    public Racket(User user, String brand, String model, Integer weightGrams, Integer headSizeSqIn) {
        this.user = user;
        this.brand = brand;
        this.model = model;
        this.weightGrams = weightGrams;
        this.headSizeSqIn = headSizeSqIn;
    }

    // Getters and Setters
    public UUID getId() {
        return id;
    }

    public void setId(UUID id) {
        this.id = id;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public String getBrand() {
        return brand;
    }

    public void setBrand(String brand) {
        this.brand = brand;
    }

    public String getModel() {
        return model;
    }

    public void setModel(String model) {
        this.model = model;
    }

    public Integer getWeightGrams() {
        return weightGrams;
    }

    public void setWeightGrams(Integer weightGrams) {
        this.weightGrams = weightGrams;
    }

    public Integer getHeadSizeSqIn() {
        return headSizeSqIn;
    }

    public void setHeadSizeSqIn(Integer headSizeSqIn) {
        this.headSizeSqIn = headSizeSqIn;
    }
}

