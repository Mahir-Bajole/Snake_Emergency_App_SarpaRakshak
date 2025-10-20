package com.example.dto;

public class HospitalDistanceDto {
    private Long id;
    private String name;
    private String address;
    private Double latitude;
    private Double longitude;
    private Boolean hasAntivenom;
    private String contact;
    private Double distanceKm;

    public HospitalDistanceDto() {}

    public HospitalDistanceDto(Long id, String name, String address, Double latitude, Double longitude, Boolean hasAntivenom, String contact, Double distanceKm) {
        this.id = id;
        this.name = name;
        this.address = address;
        this.latitude = latitude;
        this.longitude = longitude;
        this.hasAntivenom = hasAntivenom;
        this.contact = contact;
        this.distanceKm = distanceKm;
    }

 
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }

    public Double getLatitude() { return latitude; }
    public void setLatitude(Double latitude) { this.latitude = latitude; }

    public Double getLongitude() { return longitude; }
    public void setLongitude(Double longitude) { this.longitude = longitude; }

    public Boolean getHasAntivenom() { return hasAntivenom; }
    public void setHasAntivenom(Boolean hasAntivenom) { this.hasAntivenom = hasAntivenom; }

    public String getContact() { return contact; }
    public void setContact(String contact) { this.contact = contact; }

    public Double getDistanceKm() { return distanceKm; }
    public void setDistanceKm(Double distanceKm) { this.distanceKm = distanceKm; }
}
