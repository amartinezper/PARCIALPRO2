package com.lavadero.carwash.service;

import com.lavadero.carwash.dto.vehicle.VehicleRequest;
import com.lavadero.carwash.dto.vehicle.VehicleResponse;
import com.lavadero.carwash.exception.BadRequestException;
import com.lavadero.carwash.exception.ResourceNotFoundException;
import com.lavadero.carwash.model.Vehicle;
import com.lavadero.carwash.repository.VehicleRepository;
import com.lavadero.carwash.security.JwtUserPrincipal;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class VehicleService {

    private final VehicleRepository vehicleRepository;
    private final VehicleMapper vehicleMapper;

    public VehicleService(VehicleRepository vehicleRepository, VehicleMapper vehicleMapper) {
        this.vehicleRepository = vehicleRepository;
        this.vehicleMapper = vehicleMapper;
    }

    public List<VehicleResponse> getAll(JwtUserPrincipal principal) {
        List<Vehicle> vehicles = principal.isAdmin()
                ? vehicleRepository.findAll()
                : vehicleRepository.findByUserId(principal.getUserId());
        return vehicles.stream().map(vehicleMapper::toResponse).toList();
    }

    public VehicleResponse getById(Long id, JwtUserPrincipal principal) {
        return vehicleMapper.toResponse(validateOwnership(getEntity(id), principal));
    }

    @Transactional
    public VehicleResponse create(VehicleRequest request, JwtUserPrincipal principal) {
        Vehicle vehicle = new Vehicle();
        vehicle.setBrand(request.getBrand());
        vehicle.setModel(request.getModel());
        vehicle.setPlate(request.getPlate());
        vehicle.setColor(request.getColor());

        if (principal.isAdmin() && request.getUserId() != null && request.getOwnerEmail() != null) {
            vehicle.setUserId(request.getUserId());
            vehicle.setOwnerEmail(request.getOwnerEmail());
        } else {
            vehicle.setUserId(principal.getUserId());
            vehicle.setOwnerEmail(principal.getEmail());
        }

        return vehicleMapper.toResponse(vehicleRepository.save(vehicle));
    }

    @Transactional
    public VehicleResponse update(Long id, VehicleRequest request, JwtUserPrincipal principal) {
        Vehicle vehicle = validateOwnership(getEntity(id), principal);
        vehicle.setBrand(request.getBrand());
        vehicle.setModel(request.getModel());
        vehicle.setPlate(request.getPlate());
        vehicle.setColor(request.getColor());

        if (principal.isAdmin() && request.getUserId() != null && request.getOwnerEmail() != null) {
            vehicle.setUserId(request.getUserId());
            vehicle.setOwnerEmail(request.getOwnerEmail());
        }

        return vehicleMapper.toResponse(vehicleRepository.save(vehicle));
    }

    @Transactional
    public void delete(Long id, JwtUserPrincipal principal) {
        vehicleRepository.delete(validateOwnership(getEntity(id), principal));
    }

    public Vehicle getEntity(Long id) {
        return vehicleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Vehiculo no encontrado"));
    }

    private Vehicle validateOwnership(Vehicle vehicle, JwtUserPrincipal principal) {
        if (!principal.isAdmin() && !vehicle.getUserId().equals(principal.getUserId())) {
            throw new BadRequestException("Solo puedes gestionar tus propios vehiculos");
        }
        return vehicle;
    }
}

