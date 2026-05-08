package com.lavadero.carwash.service;

import com.lavadero.carwash.dto.reservation.ReservationResponse;
import com.lavadero.carwash.model.Reservation;
import org.springframework.stereotype.Component;

@Component
public class ReservationMapper {

    private final VehicleMapper vehicleMapper;
    private final WashServiceMapper washServiceMapper;

    public ReservationMapper(VehicleMapper vehicleMapper, WashServiceMapper washServiceMapper) {
        this.vehicleMapper = vehicleMapper;
        this.washServiceMapper = washServiceMapper;
    }

    public ReservationResponse toResponse(Reservation reservation) {
        ReservationResponse response = new ReservationResponse();
        response.setId(reservation.getId());
        response.setVehicle(vehicleMapper.toResponse(reservation.getVehicle()));
        response.setWashService(washServiceMapper.toResponse(reservation.getWashService()));
        response.setUserId(reservation.getUserId());
        response.setUserEmail(reservation.getUserEmail());
        response.setReservationDate(reservation.getReservationDate());
        response.setStatus(reservation.getStatus());
        response.setNotes(reservation.getNotes());
        response.setCreatedAt(reservation.getCreatedAt());
        response.setUpdatedAt(reservation.getUpdatedAt());
        return response;
    }
}

