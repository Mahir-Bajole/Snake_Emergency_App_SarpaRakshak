package com.example.dto;

import com.example.model.Rescuer;

public class RescuerDistanceDto {

    private Rescuer rescuer;
    private double distance;

    public RescuerDistanceDto(Rescuer rescuer, double distance) {
        this.rescuer = rescuer;
        this.distance = distance;
    }

    public Rescuer getRescuer() {
        return rescuer;
    }

    public double getDistance() {
        return distance;
    }
}
