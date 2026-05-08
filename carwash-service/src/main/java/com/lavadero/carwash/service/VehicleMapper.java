package com.lavadero.carwash.service;

import com.lavadero.carwash.dto.vehicle.VehicleResponse;
import com.lavadero.carwash.model.Vehicle;
import org.springframework.stereotype.Component;

@Component
public class VehicleMapper {

    public VehicleResponse toResponse(Vehicle vehicle) {
        VehicleResponse response = new VehicleResponse();
        response.setId(vehicle.getId());
        response.setBrand(vehicle.getBrand());
        response.setModel(vehicle.getModel());
        response.setPlate(vehicle.getPlate());
        response.setColor(vehicle.getColor());
        response.setUserId(vehicle.getUserId());
        response.setOwnerEmail(vehicle.getOwnerEmail());
        response.setCreatedAt(vehicle.getCreatedAt());
        response.setUpdatedAt(vehicle.getUpdatedAt());
        return response;
    }
}

