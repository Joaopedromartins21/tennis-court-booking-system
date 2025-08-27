package com.tenniscourtbooking.dto;

public class UserRegistrationDto {
    private String username;
    private String password;
    private String email;
    private String fullName;
    private String phoneNumber;
    
    // Dados da raquete
    private String racketBrand;
    private String racketModel;
    private Integer racketWeightGrams;
    private Integer racketHeadSizeSqIn;

    // Constructors
    public UserRegistrationDto() {}

    // Getters and Setters
    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    public String getRacketBrand() {
        return racketBrand;
    }

    public void setRacketBrand(String racketBrand) {
        this.racketBrand = racketBrand;
    }

    public String getRacketModel() {
        return racketModel;
    }

    public void setRacketModel(String racketModel) {
        this.racketModel = racketModel;
    }

    public Integer getRacketWeightGrams() {
        return racketWeightGrams;
    }

    public void setRacketWeightGrams(Integer racketWeightGrams) {
        this.racketWeightGrams = racketWeightGrams;
    }

    public Integer getRacketHeadSizeSqIn() {
        return racketHeadSizeSqIn;
    }

    public void setRacketHeadSizeSqIn(Integer racketHeadSizeSqIn) {
        this.racketHeadSizeSqIn = racketHeadSizeSqIn;
    }
}

