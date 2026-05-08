package com.lavadero.carwash.service;

import com.lavadero.carwash.dto.service.WashServiceResponse;
import com.lavadero.carwash.model.WashService;
import org.springframework.stereotype.Component;

@Component
public class WashServiceMapper {

    public WashServiceResponse toResponse(WashService entity) {
        WashServiceResponse response = new WashServiceResponse();
        response.setId(entity.getId());
        response.setName(entity.getName());
        response.setDescription(entity.getDescription());
        response.setPrice(entity.getPrice());
        response.setDurationMinutes(entity.getDurationMinutes());
        response.setActive(entity.isActive());
        response.setCreatedAt(entity.getCreatedAt());
        response.setUpdatedAt(entity.getUpdatedAt());
        return response;
    }
}

