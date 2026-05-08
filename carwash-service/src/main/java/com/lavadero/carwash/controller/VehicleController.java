package com.lavadero.carwash.controller;

import com.lavadero.carwash.dto.vehicle.VehicleRequest;
import com.lavadero.carwash.dto.vehicle.VehicleResponse;
import com.lavadero.carwash.security.JwtUserPrincipal;
import com.lavadero.carwash.service.VehicleService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/vehicles")
public class VehicleController {

    private final VehicleService vehicleService;

    public VehicleController(VehicleService vehicleService) {
        this.vehicleService = vehicleService;
    }

    @GetMapping
    public List<VehicleResponse> getAll(@AuthenticationPrincipal JwtUserPrincipal principal) {
        return vehicleService.getAll(principal);
    }

    @GetMapping("/{id}")
    public VehicleResponse getById(@PathVariable Long id, @AuthenticationPrincipal JwtUserPrincipal principal) {
        return vehicleService.getById(id, principal);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public VehicleResponse create(@Valid @RequestBody VehicleRequest request,
                                  @AuthenticationPrincipal JwtUserPrincipal principal) {
        return vehicleService.create(request, principal);
    }

    @PutMapping("/{id}")
    public VehicleResponse update(@PathVariable Long id,
                                  @Valid @RequestBody VehicleRequest request,
                                  @AuthenticationPrincipal JwtUserPrincipal principal) {
        return vehicleService.update(id, request, principal);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id, @AuthenticationPrincipal JwtUserPrincipal principal) {
        vehicleService.delete(id, principal);
    }
}

